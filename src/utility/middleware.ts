import { Request, Response, NextFunction } from "express";

import { invalidTokens } from "../models/investorModel";
import { verifyJwt } from "./authManager";

const checkAccess = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {

  const token = req.headers.authorization;

  try {

    if (invalidTokens.find((t: string) => t === token)) {

      res.status(401).json({
        message: "Token Expired"
      });

      return;
    }

    const payload: any = verifyJwt(token || "");

    if (payload.role === "investor") {

      next();

    } else {

      res.status(403).json({
        message: "Invalid Permission"
      });

      return;
    }

  } catch (error) {

    res.status(401).json({
      message: "Authentication Failed"
    });
  }
};

export { checkAccess };