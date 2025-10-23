import { Router, type Request, type Response } from "express";
import {
  getOtp,
  login,
  logout,
  register,
} from "../controllers/auth/authController.js";
import { authMiddleWare, type AuthRequest } from "../middlewares/auth.js";
const authRouter = Router();

authRouter.post("/getotp", getOtp);
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

authRouter.get("/check-auth", authMiddleWare, (req: AuthRequest, res: Response) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    message: "Authenticated user",
    user,
  });
});

export default authRouter;
