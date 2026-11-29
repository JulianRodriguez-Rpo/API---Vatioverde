import "./globals.css";

export const metadata = {
  title: "VatioVerde · Equipos que ahorran energía",
  description: "Tienda de equipos que gastan menos energía",
};

// Estructura comun a todas las paginas
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
        />
      </head>
      <body className="contenedor">{children}</body>
    </html>
  );
}
