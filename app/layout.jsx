export const metadata = {
  title: "Skins Market",
  description: "Loja de skins"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ background: '#0f0f0f', color: 'white', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
