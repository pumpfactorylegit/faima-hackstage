import { redirect } from "next/navigation";
import { READY_SCREENS } from "@/components/stage/screens";

// /stage deschide primul ecran din demo.
export default function StageIndex() {
  redirect(READY_SCREENS[0].href);
}
