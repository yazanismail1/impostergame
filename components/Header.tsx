import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container row">
        <Link href="/" className="brand">
          <span className="logo">🧠</span>
          <span>
            Clinical Psych Trainer
            <small>Interview prep · flashcards · weak-spot focus</small>
          </span>
        </Link>
        <nav className="nav-links">
          <Link href="/">Dashboard</Link>
          <Link href="/study">Study</Link>
          <Link href="/progress">Progress</Link>
        </nav>
      </div>
    </header>
  );
}
