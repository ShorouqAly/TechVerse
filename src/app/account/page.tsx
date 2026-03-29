import Link from 'next/link';

export default function AccountPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-8 py-24">
      <div className="card p-12 max-w-md w-full text-center">
        <div className="text-7xl mb-6">👤</div>
        <h2 className="font-orbitron text-3xl mb-4 text-primary">Your Account</h2>
        <p className="text-muted mb-8">Sign in to view orders, manage addresses, and more.</p>
        <div className="flex flex-col gap-4">
          <Link href="/" className="btn btn-primary">Sign In</Link>
          <Link href="/" className="btn btn-secondary">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
