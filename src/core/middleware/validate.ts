import { z, ZodTypeAny } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors';

export function validate(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return next(AppError.badRequest('Validation failed', parsed.error.flatten()));
    req.body = parsed.data;
    next();
  };
}
