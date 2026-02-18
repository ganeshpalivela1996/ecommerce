import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 gap-6">
      <div className="relative">
        <div className="font-display text-9xl font-black text-surface-elevated">404</div>
        <div className="absolute inset-0 font-display text-9xl font-black gradient-text opacity-80 blur-sm">404</div>
      </div>
      <h1 className="font-display text-3xl font-bold text-white">Page Not Found</h1>
      <p className="text-slate-400 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <div className="flex gap-4">
        <Link href="/" className="btn-primary px-8">Go Home</Link>
        <Link href="/products" className="btn-secondary px-8">Shop Now</Link>
      </div>
    </div>
  );
}
