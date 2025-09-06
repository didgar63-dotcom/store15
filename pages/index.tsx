import Link from 'next/link';

export default function Home() {
  return (
    <main style={{padding: '40px', fontFamily: 'ui-sans-serif, system-ui'}}>
      <h1>Luxe Boutique Demo</h1>
      <p>This build is ready for Vercel: Next.js 15 + React 19 + TypeScript.</p>
      <ul>
        <li><Link href="/signin">Sign in</Link></li>
        <li><Link href="/admin">Admin</Link></li>
        <li><a href="/api/health">API Health</a></li>
        <li><a href="/api/products">API Products</a></li>
      </ul>
    </main>
  );
}
