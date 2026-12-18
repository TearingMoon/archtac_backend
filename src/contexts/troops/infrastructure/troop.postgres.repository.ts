import type { IDatabase } from "pg-promise";
import { PostgresDatabaseSingleton } from "../../../utils/db.js";
import type { Repository } from "../../shared/infrastructure/repository.contract.js";
import type { Troop } from "../domain/troop.entity.js";

export class TroopPostgresRepository implements Repository<Troop> {
  private db: IDatabase<unknown>;

  constructor() {
    this.db = PostgresDatabaseSingleton.getDB();
  }

  findAll(): Promise<Troop[]> {
    return this.db.any<Troop>("SELECT * FROM troops ORDER BY created_at");
  }

  findById(id: string): Promise<Troop | null> {
    return this.db.oneOrNone<Troop>("SELECT * FROM troops WHERE id = $1", [id]);
  }

  create(entity: Troop): Promise<Troop> {
    return this.db.one<Troop>(
      `INSERT INTO troops (id, coordinates, name, type, color)
       VALUES ($1, $2::jsonb, $3, $4, $5) RETURNING *`,
      [
        entity.id,
        JSON.stringify(entity.coordinates),
        entity.name,
        entity.type,
        entity.color,
      ],
    );
  }

  async update(id: string, entity: Partial<Troop>): Promise<Troop | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const troop = { ...existing, ...entity, id };
    return this.db.oneOrNone<Troop>(
      `UPDATE troops
       SET coordinates = $<coordinates>::jsonb,
           name = $<name>,
           type = $<type>,
           color = $<color>
       WHERE id = $<id>
       RETURNING *`,
      { ...troop, coordinates: JSON.stringify(troop.coordinates) },
    );
  }

  delete(id: string): Promise<boolean> {
    return this.db.result(
      "DELETE FROM troops WHERE id = $1",
      [id],
      (result) => result.rowCount > 0,
    );
  }
}