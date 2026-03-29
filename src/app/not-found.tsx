import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-8 gap-6">
      <div className="text-9xl">🔭</div>
      <h1 className="font-orbitron text-8xl font-black gradient-text">404</h1>
      <h2 className="font-orbitron text-3xl">Page Not Found</h2>
      <p className="text-muted text-xl max-w-lg">
        Looks like this page has been lost in the digital void. Let&apos;s get you back on track.
      </p>
      <div className="flex gap-4 flex-wrap justify-center mt-4">
        <Link href="/" className="btn btn-primary">Back to Home</Link>
        <Link href="/collections/all" className="btn btn-secondary">Shop Products</Link>
      </div>
    </div>
  );
}
