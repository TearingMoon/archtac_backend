import type { Repository } from "../../shared/infrastructure/repository.contract.js";
import type { Troop } from "../domain/troop.entity.js";

interface TroopRepository extends Repository<Troop> {
  create(entity: Troop, operator?: string): Promise<Troop>;
  delete(id: string, operator?: string): Promise<boolean>;
  events(): Promise<unknown[]>;
  update(
    id: string,
    entity: Partial<Troop>,
    operator?: string,
  ): Promise<Troop | null>;
}
export class TroopService {
  constructor(private troopRepository: TroopRepository) {}

  findAll(): Promise<Troop[]> {
    return this.troopRepository.findAll();
  }

  findById(id: string): Promise<Troop | null> {
    return this.troopRepository.findById(id);
  }

  create(entity: Troop, operator: string): Promise<Troop> {
    return this.troopRepository.create(entity, operator);
  }

  events() {
    return this.troopRepository.events();
  }
  update(
    id: string,
    entity: Partial<Troop>,
    operator: string,
  ): Promise<Troop | null> {
    return this.troopRepository.update(id, entity, operator);
  }

  delete(id: string, operator: string): Promise<boolean> {
    return this.troopRepository.delete(id, operator);
  }
}
