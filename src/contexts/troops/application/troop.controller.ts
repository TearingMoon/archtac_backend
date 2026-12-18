import type { Request, Response } from "express";
import type { Coordinates, Troop } from "../domain/troop.entity.js";
import type { TroopService } from "./troop.service.js";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseTroop(body: Record<string, unknown>): Omit<Troop, "id"> | null {
  const { coordinates, name, type, color } = body;
  if (
    coordinates === null ||
    typeof coordinates !== "object" ||
    typeof name !== "string" ||
    !name.trim() ||
    typeof type !== "string" ||
    !type.trim() ||
    typeof color !== "string" ||
    !color.trim()
  ) {
    return null;
  }

  return {
    coordinates: coordinates as Coordinates,
    name: name.trim(),
    type: type.trim(),
    color: color.trim(),
  };
}

export class TroopController {
  constructor(private troopService: TroopService) {}

  async getAll(_req: Request, res: Response) {
    res.status(200).json(await this.troopService.findAll());
  }

  async getById(req: Request, res: Response) {
    const id = this.readId(req, res);
    if (!id) return;

    const troop = await this.troopService.findById(id);
    if (!troop) {
      res.status(404).json({ message: "Troop not found" });
      return;
    }
    res.status(200).json(troop);
  }

  async create(req: Request, res: Response) {
    const troopFields = parseTroop(req.body ?? {});
    if (!troopFields) {
      res.status(400).json({ message: "Coordinates, name, type and color are required" });
      return;
    }

    const troop = await this.troopService.create({
      id: crypto.randomUUID(),
      ...troopFields,
    });
    res.status(201).json(troop);
  }

  async update(req: Request, res: Response) {
    const id = this.readId(req, res);
    if (!id) return;

    const troopFields = parseTroop(req.body ?? {});
    if (!troopFields) {
      res.status(400).json({ message: "Coordinates, name, type and color are required" });
      return;
    }

    const troop = await this.troopService.update(id, troopFields);
    if (!troop) {
      res.status(404).json({ message: "Troop not found" });
      return;
    }
    res.status(200).json(troop);
  }

  async delete(req: Request, res: Response) {
    const id = this.readId(req, res);
    if (!id) return;

    if (!(await this.troopService.delete(id))) {
      res.status(404).json({ message: "Troop not found" });
      return;
    }
    res.status(204).end();
  }

  private readId(req: Request, res: Response): string | null {
    const id = req.params.id;
    if (typeof id !== "string" || !UUID_PATTERN.test(id)) {
      res.status(400).json({ message: "Invalid id" });
      return null;
    }
    return id;
  }
}