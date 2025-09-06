import type { NextApiRequest, NextApiResponse } from 'next';
import { getApiSession } from '../../lib/session';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, password } = req.body || {};
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    const session = await getApiSession(req, res);
    session.user = { email };
    await session.save();
    res.status(200).json({ ok: true });
  } else {
    res.status(401).json({ ok: false });
  }
}
