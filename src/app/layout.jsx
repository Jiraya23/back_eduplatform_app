import "./globals.css";

export const metadata = {
  title: 'EduPlattform Admin',
  description: 'Interface d\'administration EduPlattform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
