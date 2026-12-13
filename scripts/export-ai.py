"""Exportul conversațiilor AI pentru predare (mailul HACKSTAGE: „export of your AI conversation history … as a .md file”).

Transformă exporturile brute într-un .md curat: doar ce a scris omul și ce a răspuns agentul; fiecare unealtă folosită
apare pe un singur rând; fără gândirea internă, fără rezultatele uneltelor, fără metadatele aplicației (exportul brut
conține câmpuri interne, de ex. „credential”: NU se trimite niciodată brut). Șterge cheile, parolele, tokenurile,
linkul de predare (are codul echipei) și adresele de e-mail.

Acceptă: zip-ul „Export” din aplicația Claude (Claude Code), fișiere .jsonl (Claude Code sau Codex: ~/.codex/sessions/…),
fișiere .md. Folosire (din folderul faima):
    python3 scripts/export-ai.py --nume "A · Claude Opus 5.5" ~/Downloads/session-export-*.zip
    python3 scripts/export-ai.py --nume "Astra · Codex" ~/.codex/sessions/2026/12/12/*.jsonl ~/.codex/sessions/2026/12/13/*.jsonl
Rezultatul: docs/predare/ai/<nume>.md (și raportul a ce s-a șters).
"""
import argparse, json, re, sys, zipfile, io
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "predare" / "ai"

REDACT = [
    (re.compile(r"AIza[0-9A-Za-z_\-]{20,}"), "[CHEIE ȘTEARSĂ]"),
    (re.compile(r"\bsk-[A-Za-z0-9_\-]{16,}"), "[CHEIE ȘTEARSĂ]"),
    (re.compile(r"\bsk-ant-[A-Za-z0-9_\-]{10,}"), "[CHEIE ȘTEARSĂ]"),
    (re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}"), "[TOKEN ȘTERS]"),
    (re.compile(r"\bxox[abprs]-[A-Za-z0-9\-]{10,}"), "[TOKEN ȘTERS]"),
    (re.compile(r"\beyJ[A-Za-z0-9_\-]{20,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}"), "[TOKEN ȘTERS]"),
    (re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----.*?-----END [A-Z ]*PRIVATE KEY-----", re.S), "[CHEIE PRIVATĂ ȘTEARSĂ]"),
    (re.compile(r"((?:API|SECRET|TOKEN|PASSWORD|PASS|PAROLA|KEY)[A-Z_]*\s*[=:]\s*)[\"']?[^\s\"'`]{6,}", re.I), r"\1[ȘTERS]"),
    (re.compile(r"https?://hackstage\.ai/pass\S*", re.I), "[LINKUL DE PREDARE, ȘTERS]"),
    (re.compile(r"[?&]p=[A-Z0-9]{6,}"), "[COD ȘTERS]"),
    (re.compile(r"\bHS-[A-Z0-9]{4,}\b"), "[COD ȘTERS]"),
    (re.compile(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}"), "[e-mail]"),
]
NOISE = [
    re.compile(r"<system-reminder>.*?</system-reminder>", re.S),
    re.compile(r"<(?:command|local-command)-[a-z-]+>.*?</(?:command|local-command)-[a-z-]+>", re.S),
    re.compile(r"data:image/[a-z]+;base64,[A-Za-z0-9+/=]+"),
]


def clean(text: str, stats: dict) -> str:
    for rx in NOISE:
        text = rx.sub("", text)
    for rx, rep in REDACT:
        text, n = rx.subn(rep, text)
        if n:
            stats[rep] = stats.get(rep, 0) + n
    return text.strip()


def tool_line(name: str, inp) -> str:
    if not isinstance(inp, dict):
        try:
            inp = json.loads(inp)
        except Exception:
            inp = {}
    what = inp.get("description") or inp.get("intro") or inp.get("file_path") or inp.get("path") or inp.get("url") or inp.get("query") or inp.get("command") or ""
    what = str(what).split("\n")[0][:160]
    short = name.split("__")[-1]
    return f"> 🔧 `{short}`" + (f" · {what}" if what else "")


def from_claude(lines, stats):
    turns = []
    for l in lines:
        try:
            d = json.loads(l)
        except Exception:
            continue
        t = d.get("type")
        if t not in ("user", "assistant") or d.get("isSidechain"):
            continue
        m = d.get("message") or {}
        content = m.get("content")
        parts = []
        if isinstance(content, str):
            parts.append(clean(content, stats))
        elif isinstance(content, list):
            for c in content:
                ct = c.get("type")
                if ct == "text":
                    parts.append(clean(c.get("text", ""), stats))
                elif ct == "tool_use" and t == "assistant":
                    parts.append(clean(tool_line(c.get("name", "?"), c.get("input", {})), stats))
        parts = [p for p in parts if p]
        if parts:
            turns.append(("Omul" if t == "user" else "Agentul", d.get("timestamp", ""), "\n\n".join(parts)))
    return turns


def from_codex(lines, stats):
    turns = []
    for l in lines:
        try:
            d = json.loads(l)
        except Exception:
            continue
        p = d.get("payload", d)
        ts = d.get("timestamp", "")
        if p.get("type") == "message" and p.get("role") in ("user", "assistant"):
            txt = []
            for c in p.get("content") or []:
                if isinstance(c, dict) and c.get("type") in ("input_text", "output_text", "text"):
                    txt.append(c.get("text", ""))
            text = clean("\n".join(txt), stats)
            if text and not text.startswith("<environment_context>") and not text.startswith("<user_instructions>"):
                turns.append(("Omul" if p["role"] == "user" else "Agentul", ts, text))
        elif p.get("type") in ("function_call", "custom_tool_call", "local_shell_call"):
            args = p.get("arguments") or p.get("input") or p.get("action") or {}
            turns.append(("Agentul", ts, clean(tool_line(p.get("name", "shell"), args), stats)))
    return turns


def read_inputs(paths):
    for p in paths:
        p = Path(p).expanduser()
        if p.suffix == ".zip":
            with zipfile.ZipFile(p) as z:
                names = [n for n in z.namelist() if n.endswith("transcript.jsonl")] or [n for n in z.namelist() if n.endswith(".jsonl")]
                for n in names[:1]:
                    yield p.name, io.TextIOWrapper(z.open(n), encoding="utf-8", errors="ignore").read().splitlines()
        elif p.suffix == ".jsonl":
            yield p.name, p.read_text(encoding="utf-8", errors="ignore").splitlines()
        elif p.suffix == ".md":
            yield p.name, ["__MD__", p.read_text(encoding="utf-8", errors="ignore")]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--nume", required=True, help='ex. "A · Claude Opus 5.5"')
    ap.add_argument("fisiere", nargs="+")
    a = ap.parse_args()
    stats, sections = {}, []
    for name, lines in read_inputs(a.fisiere):
        if lines and lines[0] == "__MD__":
            sections.append((name, [("Text", "", clean(lines[1], stats))]))
            continue
        codex = any('"payload"' in l[:200] or '"response_item"' in l[:200] for l in lines[:50])
        turns = from_codex(lines, stats) if codex else from_claude(lines, stats)
        sections.append((name, turns))
    OUT.mkdir(parents=True, exist_ok=True)
    slug = re.sub(r"[^a-z0-9]+", "-", a.nume.lower().replace("·", " ")).strip("-")
    out = OUT / f"{slug}.md"
    n = sum(len(t) for _, t in sections)
    with out.open("w", encoding="utf-8") as f:
        f.write(f"# Conversațiile AI · {a.nume}\n\n")
        f.write("Exportat pentru predarea HACKSTAGE 2026 (echipa MrPLENTY). Conține ce a scris omul și ce a răspuns agentul; "
                "fiecare unealtă folosită apare pe un rând (🔧). Fără gândirea internă și fără rezultatele uneltelor. "
                "Cheile, parolele, tokenurile, linkul de predare și adresele de e-mail sunt șterse automat.\n\n")
        for name, turns in sections:
            if len(sections) > 1:
                f.write(f"\n---\n\n## Sesiunea: {name}\n\n")
            for who, ts, text in turns:
                stamp = f" · {ts[:16].replace('T', ' ')}" if ts else ""
                f.write(f"**{who}**{stamp}\n\n{text}\n\n")
    left = [rx.pattern for rx, _ in REDACT[:6] if rx.search(out.read_text(encoding="utf-8"))]
    print(f"{out.relative_to(ROOT)}: {n} mesaje, {out.stat().st_size // 1024} KB")
    print("Șters automat: " + (", ".join(f"{k} ×{v}" for k, v in stats.items()) or "nimic"))
    if left:
        print("ATENȚIE: au rămas tipare de chei; NU trimite fișierul.", left); sys.exit(1)
    print("Citește-l o dată cap-coadă înainte de predare.")


if __name__ == "__main__":
    main()
