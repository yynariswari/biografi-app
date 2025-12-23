export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <title>Biografi</title>
      </head>
      <body style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
        {children}
      </body>
    </html>
  );
}
