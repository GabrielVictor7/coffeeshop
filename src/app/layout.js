import "./globals.css";

export const metadata = {
  title: "Coffeeshop",
  description: "Sistema de pedidos para cafeteria",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-coffee-50 text-coffee-900 antialiased">
        {children}
      </body>
    </html>
  );
}
