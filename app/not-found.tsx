import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for does not exist.</p>
        <Link href="/" className="btn btn-primary">Back to home</Link>
      </div>
    </main>
  );
}
