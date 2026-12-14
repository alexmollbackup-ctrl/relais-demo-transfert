import { greeting } from "../lib/greeting.js";

export default function Home() {
  return (
    <main>
      <h1>Démo de transfert</h1>
      <p>{greeting("visiteur")}</p>
      <p>
        Ce site jetable sert à essayer, de bout en bout, le transfert d&apos;un site en ligne avec Relais :
        dépôt GitHub et projet Vercel passent du vendeur à l&apos;acheteur.
      </p>
    </main>
  );
}
