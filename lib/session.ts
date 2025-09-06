import type { SessionOptions } from 'iron-session';
import { getIronSession } from 'iron-session';
import type { NextApiRequest, NextApiResponse } from 'next';
import type { GetServerSidePropsContext } from 'next';

export type SessionUser = { email: string };
export type SessionData = { user?: SessionUser };

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD ?? 'change-me-change-me-change-me-change-me-123456',
  cookieName: 'luxe_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7 // 7 days
  }
};

export function getApiSession(req: NextApiRequest, res: NextApiResponse) {
  return getIronSession<SessionData>(req, res, sessionOptions);
}

export function getSsrSession(ctx: GetServerSidePropsContext) {
  // iron-session works with Node IncomingMessage/ServerResponse
  // The cast keeps types simple in getServerSideProps.
  return getIronSession<SessionData>(ctx.req as any, ctx.res as any, sessionOptions);
}
