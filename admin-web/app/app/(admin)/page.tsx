import { redirect } from "next/navigation";

// A página de entrada do admin passou a ser a Analytics (pedido do Rafael,
// 2026-12-14). O que precisa de atenção está no sino e nos números do menu.
export default function Home() {
  redirect("/analytics");
}
