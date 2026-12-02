import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">🎬 IMR</Link>
        <ul className="flex gap-6">
          <li><Link href="/" className="hover:text-amber-400">Home</Link></li>
          <li><Link href="/movies" className="hover:text-amber-400">Movies</Link></li>
        </ul>
      </div>
    </nav>
  );
}