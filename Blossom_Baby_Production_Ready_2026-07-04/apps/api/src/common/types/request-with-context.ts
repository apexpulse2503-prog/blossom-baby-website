import type { Request } from 'express';

export type AuthenticatedUser = {
  id: string;
  sessionId: string;
  email: string;
  roles: string[];
  permissions: string[];
};

export type RequestWithContext = Request & {
  requestId: string;
  user?: AuthenticatedUser;
};
