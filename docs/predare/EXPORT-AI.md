# EXPORTUL CONVERSAȚIILOR AI (cerința din mail, puncte în plus) — ULTIMUL TASK, după ce s-a terminat tot (~09:20)
Mailul: „an export of your AI conversation history from the build, as a .md file uploaded with the hand-in … Remove any passwords or API keys”. **Se face o singură dată, la final**, ca să conțină toată munca. **Exportul brut NU se trimite niciodată** (are câmpuri interne): trece mereu prin `scripts/export-ai.py`, care păstrează doar conversația și șterge cheile, parolele, tokenurile, linkul de predare și e-mailurile.

## Laptopul A (Claude Code, Opus 5.5) — face A
1. În aplicația Claude, pentru fiecare sesiune FAIMA din timpul construcției (12–13 dec): meniul sesiunii → **Export** (sau agentul: `export_transcript`). Zipurile apar în `~/Downloads/session-export-*.zip`.
2. `python3 scripts/export-ai.py --nume "A · Claude Opus 5.5" ~/Downloads/session-export-*.zip` → `docs/predare/ai/a-claude-opus-5-5.md`.

## Laptopul B (Fable 5.2, Claude) — face Fable
1. La fel: fiecare sesiune FAIMA → **Export** → `~/Downloads/session-export-*.zip`.
2. În proiectul lui: `python3 scripts/export-ai.py --nume "B · Claude Fable 5.2" ~/Downloads/session-export-*.zip`.
3. Trimite lui A `docs/predare/ai/b-claude-fable-5-2.md` (în zip-ul B final sau separat).

## Laptopul C (Astra 6.3, Codex) — face Astra
1. Conversațiile Codex sunt în `~/.codex/sessions/2026/12/12/` și `~/.codex/sessions/2026/12/13/` (fișiere `rollout-*.jsonl`).
2. În proiectul ei: `python3 scripts/export-ai.py --nume "C · Astra 6.3 (Codex)" ~/.codex/sessions/2026/12/12/*.jsonl ~/.codex/sessions/2026/12/13/*.jsonl`.
3. Trimite lui A `docs/predare/ai/c-astra-6-3-codex.md`.

## La A, înainte de repo
- Pune cele trei fișiere în `docs/predare/ai/` și scrie `docs/predare/ai/README.md` (cine e fiecare agent, rolul lui, orele).
- `grep -rniE "AIza|sk-|ghp_|GEMINI_API_KEY=|hackstage.ai/pass|password|parola" docs/predare/ai/` → **zero rezultate**.
- **Le citește o dată, cap-coadă** (sau măcar le parcurge): nimic personal, nimic ce n-ar trebui public.
- Le urcă în repo cu predarea și le atașează la formular dacă formularul cere fișierul.
