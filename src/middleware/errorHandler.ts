import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { EmployeeAlreadyExistsError, EmployeeNotFoundError } from '../service/EmployeesServiceMap.js';

function getZodMessage(error: ZodError): string {
  return error.issues.reduce((res: string, iss) => {
    const separator = res ? '; ' : '';
    return res + separator + String(iss.path[0]) + ': ' + iss.message;
  }, '');
}

export default function errorHandler(error: Error, _req: Request, res: Response, _next: NextFunction): void {
  let status = 400;
  
  if (error instanceof EmployeeAlreadyExistsError) {
    status = 409;
  } else if (error instanceof EmployeeNotFoundError) {
    status = 404;
  }
  
  const message = error instanceof ZodError ? getZodMessage(error) : error.message;
  
  res.statusCode = status;
  res.send(message);
}