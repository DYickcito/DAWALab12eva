import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "COREcourses | Gestión de Cursos Tecnológicos",
  description: "Plataforma premium para catalogar, filtrar y administrar cursos tecnológicos con APIs modernas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased transition-colors duration-300`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 font-sans">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="border-t border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 py-6 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 dark:text-zinc-500 font-medium">
            <p>© {new Date().getFullYear()} COREcourses. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Términos</a>
              <span className="text-zinc-200 dark:text-zinc-800">|</span>
              <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Privacidad</a>
              <span className="text-zinc-200 dark:text-zinc-800">|</span>
              <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Soporte</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

