import { redirect } from "next/navigation";

// Adresa simplă duce la aplicația beta. Prima variantă a proiectului rămâne la /brand, /artist și /stage,
// iar demo-ul prezentat la evaluarea intermediară la /app/demo.
export default function Home() {
  redirect("/beta");
}
