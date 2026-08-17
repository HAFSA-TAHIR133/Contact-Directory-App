import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Contact Directory App',
  description: 'Full-stack Next.js + Sequelize + PostgreSQL CRUD App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="bg-slate-950 text-slate-100 min-h-screen font-sans antialiased"
        suppressHydrationWarning
      >
        {/* Full width navbar */}
        <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link
              href="/contacts"
              className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent hover:opacity-90 transition"
            >
              Contact Directory
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link
                href="/contacts"
                className="text-slate-300 hover:text-violet-400 transition"
              >
                All Contacts
              </Link>
              <Link
                href="/contacts/add"
                className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-violet-500 hover:to-indigo-500 transition shadow-lg shadow-violet-900/30"
              >
                + Add New
              </Link>
            </div>
          </div>
        </nav>

        <main className="py-10 px-4">{children}</main>
      </body>
    </html>
  );
}