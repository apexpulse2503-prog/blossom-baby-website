import { Injectable, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Response } from 'express';
import { randomUUID } from 'node:crypto';
import type { RequestWithContext } from '../types/request-with-context';

@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  use(request: RequestWithContext, response: Response, next: NextFunction) {
    const incoming = request.header('x-request-id');
    request.requestId = incoming && incoming.length <= 100 ? incoming : randomUUID();
    response.setHeader('x-request-id', request.requestId);
    next();
  }
}
