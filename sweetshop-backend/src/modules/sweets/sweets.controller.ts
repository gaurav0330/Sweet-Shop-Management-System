import { Request, Response } from "express";
import { SweetService } from "./sweets.service";

import { AuthRequest } from "../../middleware/auth";

const service = new SweetService();

export class SweetsController {
    //Controller of Sweets Route 
    create = async (req: Request, res: Response) => {
        const sweet = await service.create(req.body);
        return res.status(201).json(sweet);
    };

    getAll = async (_req: Request, res: Response) => {
        const sweets = await service.findAll();
        return res.status(200).json(sweets);
    };

    search = async (req: Request, res: Response) => {
        const sweets = await service.search(req.query);
        return res.status(200).json(sweets);
    };

      // Update sweet
  update = async (req: Request, res: Response) => {
    const sweetId = Number(req.params.id);
    const updatedSweet = await service.update(sweetId, req.body);
    return res.status(200).json(updatedSweet);
  };

  // Delete sweet (admin only)
  delete = async (req: AuthRequest, res: Response) => {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Forbidden" });
    }

    const sweetId = Number(req.params.id);
    await service.delete(sweetId);
    return res.status(204).send();
  };




}
