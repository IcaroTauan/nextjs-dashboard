import '@/app/ui/global.css';
import {inter} from '@/app/ui/fonts';
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
     <body className={`${inter.className} antialiased`}>
     <h1>Meu Site</h1>
      {children}</body>
    </html>
  );
}
