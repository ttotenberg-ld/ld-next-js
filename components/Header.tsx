import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:opacity-90 transition-opacity">
            Next.js App
          </Link>
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="hover:underline transition-all">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline transition-all">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline transition-all">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
