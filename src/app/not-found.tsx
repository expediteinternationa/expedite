import Link from "next/link";
export default function NotFound() {
  return (
    <main id="home" className="wrap" style={{ padding: "96px 24px", textAlign: "center" }}>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-muted mt-3">The page you are looking for does not exist.</p>
      <p className="mt-6">
        <Link className="btn" href="/">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
