import {
  ArgumentsHost,
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ExceptionFilter,
} from '@nestjs/common';
import type { Response } from 'express';
import type { RequestWithContext } from '../types/request-with-context';

type ErrorBody = {
  statusCode?: number;
  message?: string | string[];
  error?: string;
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const request = context.getRequest<RequestWithContext>();
    const response = context.getResponse<Response>();
    const isHttp = exception instanceof HttpException;
    const status = isHttp ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const body = isHttp ? (exception.getResponse() as string | ErrorBody) : undefined;
    const details = typeof body === 'object' ? body.message : undefined;
    const message =
      status >= 500
        ? 'An unexpected error occurred'
        : typeof body === 'string'
          ? body
          : body?.error ?? 'Request failed';

    if (status >= 500) {
      this.logger.error(
        JSON.stringify({
          event: 'unhandled_error',
          requestId: request.requestId,
          path: request.originalUrl,
          error: exception instanceof Error ? exception.message : String(exception),
          stack: exception instanceof Error ? exception.stack : undefined,
        }),
      );
    }

    response.status(status).json({
      ok: false,
      error: {
        code: this.codeFor(status),
        message,
        ...(details ? { details } : {}),
      },
      requestId: request.requestId,
      timestamp: new Date().toISOString(),
    });
  }

  private codeFor(status: number) {
    return (
      {
        400: 'VALIDATION_ERROR',
        401: 'UNAUTHORIZED',
        403: 'FORBIDDEN',
        404: 'NOT_FOUND',
        409: 'CONFLICT',
        429: 'RATE_LIMITED',
        500: 'INTERNAL_ERROR',
      }[status] ?? `HTTP_${status}`
    );
  }
}
