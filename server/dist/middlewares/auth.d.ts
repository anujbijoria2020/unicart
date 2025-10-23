import type { NextFunction, Request, Response } from "express";
import { type JwtPayload } from "jsonwebtoken";
export interface AuthRequest extends Request {
    user?: string | JwtPayload;
}
export declare const authMiddleWare: (req: AuthRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=auth.d.ts.map