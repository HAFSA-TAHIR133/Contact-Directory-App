import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-xl mx-auto text-center mt-16 p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl shadow-black/40">
      <h1 className="text-3xl font-extrabold mb-3 bg-gradient-to-r from-violet-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
        Welcome to Contact Directory
      </h1>
      <p className="text-slate-400 mb-8 leading-relaxed">
        A full-stack CRUD application built with Next.js App Router, Sequelize, and PostgreSQL.
      </p>
      <Link
        href="/contacts"
        className="inline-block bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-violet-500 hover:to-indigo-500 transition shadow-lg shadow-violet-950/50"
      >
        View Directory
      </Link>
    </div>
  );
}