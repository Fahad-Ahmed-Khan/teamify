/** @format */

class ErrorHandler extends Error {
  public statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ErrorHandler';

    Error.captureStackTrace(this, this.constructor);
  }
}

export default ErrorHandler;
