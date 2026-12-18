import type { Repository } from "../../shared/infrastructure/repository.contract.js";
import type { Troop } from "../domain/troop.entity.js";

export class TroopService {
  constructor(private troopRepository: Repository<Troop>) {}

  findAll(): Promise<Troop[]> {
    return this.troopRepository.findAll();
  }

  findById(id: string): Promise<Troop | null> {
    return this.troopRepository.findById(id);
  }

  create(entity: Troop): Promise<Troop> {
    return this.troopRepository.create(entity);
  }

  update(id: string, entity: Partial<Troop>): Promise<Troop | null> {
    return this.troopRepository.update(id, entity);
  }

  delete(id: string): Promise<boolean> {
    return this.troopRepository.delete(id);
  }
}