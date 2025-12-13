import { Response } from "express";
import { InventoryService } from "./inventory.service";
import { AuthRequest } from "../../middleware/auth";

const service = new InventoryService();

export class InventoryController {
  // Purchase endpoint
  purchase = async (req: AuthRequest, res: Response) => {
    const sweetId = Number(req.params.id);
    const { quantity } = req.body;

    const updatedSweet = await service.purchaseSweet(
      sweetId,
      req.user.id,
      quantity
    );

    return res.status(200).json(updatedSweet);
  };

  // Restock endpoint (admin only)
  restock = async (req: AuthRequest, res: Response) => {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Forbidden" });
    }

    const sweetId = Number(req.params.id);
    const { quantity } = req.body;

    const updatedSweet = await service.restockSweet(sweetId, quantity);

    return res.status(200).json(updatedSweet);
  };
}
