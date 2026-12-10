import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "./config";

export const userMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  // Step 1: Get authorization header
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "You are not logged in",
    });
  }

  // Step 2: Extract token
  const token = header.slice("Bearer ".length);

  try {

    // Step 3: Verify token
    const decoded = jwt.verify(token, JWT_PASSWORD);

    // Step 4: Check decoded token
    if (typeof decoded === "string" || !decoded.id) {
      return res.status(403).json({
        message: "You are not logged in",
      });
    }

    // Step 5: Attach user ID to request
    // @ts-ignore
    req.userId = decoded.id;

    // Step 6: Move to the next middleware or route
    next();

  } catch (error) {
    return res.status(401).json({
      message: "You are not logged in",
    });
  }
};

//override the types of the express request object to include userId