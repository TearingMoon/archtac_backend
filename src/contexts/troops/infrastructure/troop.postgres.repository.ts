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
      `INSERT INTO troops (id, coordinates, name, type, color,status)
       VALUES ($1, $2::jsonb, $3, $4, $5,$6) RETURNING *`,
      [
        entity.id,
        JSON.stringify(entity.coordinates),
        entity.name,
        entity.type,
        entity.color,
        entity.status,
      ],
    );
  }

  events() {
    return this.db.any(
      "SELECT created_at as time,operator,unit,detail FROM events ORDER BY id DESC LIMIT 200",
    );
  }
  async update(
    id: string,
    entity: Partial<Troop>,
    operator = "Sistema",
  ): Promise<Troop | null> {
    return this.db.tx(async (t) => {
      const old = await t.oneOrNone<Troop>(
        "SELECT * FROM troops WHERE id=$1 FOR UPDATE",
        [id],
      );
      if (!old) return null;
      const next = { ...old, ...entity };
      const updated = await t.one<Troop>(
        "UPDATE troops SET coordinates=$2::jsonb,name=$3,type=$4,color=$5,status=$6 WHERE id=$1 RETURNING *",
        [
          id,
          JSON.stringify(next.coordinates),
          next.name,
          next.type,
          next.color,
          next.status,
        ],
      );
      const states = ["Operativa", "En tránsito", "En alerta", "Inactiva"];
      const changes: string[] = [];
      if (old.status !== next.status)
        changes.push(states[old.status] + " → " + states[next.status]);
      const a = old.coordinates,
        b = next.coordinates;
      if (a.x !== b.x || a.y !== b.y)
        changes.push(
          "Posición (lon, lat) (" +
            a.x +
            ", " +
            a.y +
            ") → (" +
            b.x +
            ", " +
            b.y +
            ")",
        );
      for (const key of ["name", "type", "color"] as const)
        if (old[key] !== next[key]) changes.push(old[key] + " → " + next[key]);
      if (changes.length)
        await t.none(
          "INSERT INTO events(operator,unit,detail) VALUES($1,$2,$3)",
          [operator, next.name, changes.join(" · ")],
        );
      return updated;
    });
  }

  delete(id: string): Promise<boolean> {
    return this.db.result(
      "DELETE FROM troops WHERE id = $1",
      [id],
      (result) => result.rowCount > 0,
    );
  }
}
