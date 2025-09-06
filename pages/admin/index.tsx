import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import { getSsrSession } from '../../lib/session';

type Props = { email: string };

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const session = await getSsrSession(ctx);
  if (!session.user) {
    return { redirect: { destination: '/signin', permanent: false } };
  }
  return { props: { email: session.user.email } };
};

export default function Admin({ email }: Props) {
  return (
    <main style={{padding: 32, fontFamily: 'ui-sans-serif, system-ui'}}>
      <h1>Admin Dashboard</h1>
      <p>Signed in as <b>{email}</b></p>
      <form method="post" action="/api/logout">
        <button>Sign out</button>
      </form>
      <p style={{marginTop: 16}}>
        <Link href="/">← Back home</Link>
      </p>
    </main>
  );
}
