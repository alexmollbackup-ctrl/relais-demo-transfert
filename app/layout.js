export const metadata = {
  title: "Démo de transfert — Relais",
  description: "Site jetable servant à essayer un transfert de site avec Relais.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "4rem auto", padding: "0 1rem", lineHeight: 1.6 }}>
        {children}
      </body>
    </html>
  );
}
