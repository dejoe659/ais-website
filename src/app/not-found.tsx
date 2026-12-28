import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mt-4">The page you were looking for does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
    </section>
  );
}
