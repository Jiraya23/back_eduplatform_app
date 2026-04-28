import "./globals.css";
import { AuthProvider } from '@/hooks/useAuth';

export const metadata = {
  title: 'EduPlattform Admin',
  description: 'Interface d\'administration EduPlattform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
