import "./globals.css";

export const metadata = {
  title: "Talabalar",
  description: "Next.js + Supabase CRUD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
