import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const service = new AuthService();

export class AuthController {
  register = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const result = await service.register(username, password);
    return res.status(201).json(result);
  };

  login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const result = await service.login(username, password);
    return res.status(200).json(result);
  };
}
