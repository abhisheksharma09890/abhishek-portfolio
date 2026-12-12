import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-content-center gap-6 p-8 text-center">
      <h1 className="display">
        Off the <i className="text-lavender-ink">route.</i>
      </h1>
      <p className="text-muted">This page does not exist.</p>
      <Link href="/" className="pill pill-dark justify-self-center">
        Back to the start
      </Link>
    </main>
  );
}
