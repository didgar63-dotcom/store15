import type { NextApiRequest, NextApiResponse } from 'next';
import { getApiSession } from '../../lib/session';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const session = await getApiSession(req, res);
  await session.destroy();
  res.status(200).json({ ok: true });
}
