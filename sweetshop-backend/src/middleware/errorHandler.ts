import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("Error:", err.message);

  const status =
    err.statusCode ||
    (err.message === "Invalid credentials" ? 401 : 400);

  return res.status(status).json({
    error: err.message || "Something went wrong",
  });
};
