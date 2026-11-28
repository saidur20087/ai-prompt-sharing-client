import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="text-brand-gradient text-8xl font-black">404</p>
      <h1 className="mt-4 text-2xl font-black tracking-tight">Page not found</h1>
      <p className="mt-2 text-sm text-muted">The page you are looking for does not exist or has been moved.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}
