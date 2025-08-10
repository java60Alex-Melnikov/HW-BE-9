import { NextFunction, Request, Response } from 'express';
import _ from 'lodash';
import { ZodType } from 'zod';

export function validation(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    let data = req.body;
    if (!data || _.isEmpty(data)) {
      data = !req.params || _.isEmpty(req.params) ? req.query : req.params;
    }
    if (!_.isEmpty(data)) {
      req.body = schema.parse(data);
    }
    next();
  };
}