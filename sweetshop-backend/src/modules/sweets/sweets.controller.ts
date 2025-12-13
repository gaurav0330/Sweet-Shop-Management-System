import { Request, Response } from "express";
import { SweetService } from "./sweets.service";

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



}
