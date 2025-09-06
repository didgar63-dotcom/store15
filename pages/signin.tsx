import { useState } from 'react';
import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    setLoading(false);
    if (res.ok) {
      router.push('/admin');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <main style={{padding: 32, fontFamily: 'ui-sans-serif, system-ui'}}>
      <h1>Sign in</h1>
      <p>Demo credentials via env: <code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code>.</p>
      <form onSubmit={submit} style={{display: 'grid', gap: 12, maxWidth: 360}}>
        <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
        {error && <p style={{color: 'crimson'}}>{error}</p>}
      </form>
    </main>
  );
}
