import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center py-3">
      <h1 className="text-xl font-semibold">Collection Library</h1>
      <nav>
        <ul className="flex gap-5">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
