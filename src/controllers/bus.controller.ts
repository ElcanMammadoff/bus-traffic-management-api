import { v4 as uuidv4 } from 'uuid';
import { db } from '../data/database';
import { Bus, CreateBusDto, UpdateBusDto } from '../types';

export class BusController {
  getAll(): Bus[] {
    return db.getAllBuses();
  }

  getById(id: string): Bus | undefined {
    return db.getBusById(id);
  }

  create(dto: CreateBusDto): Bus {
    const newBus: Bus = {
      id: uuidv4(),
      model: dto.model.trim(),
      passengersLimit: dto.passengersLimit,
      assignedRouteId: null
    };

    return db.createBus(newBus);
  }

  update(id: string, dto: UpdateBusDto): Bus | undefined {
    const updates: Partial<Bus> = {};
    if (dto.model !== undefined) updates.model = dto.model.trim();
    if (dto.passengersLimit !== undefined) updates.passengersLimit = dto.passengersLimit;

    return db.updateBus(id, updates);
  }

  delete(id: string): boolean {
    return db.deleteBus(id);
  }

  assign(id: string, routeId: string): { success: boolean; bus?: Bus; error?: string } {
    const bus = db.getBusById(id);

    if (!bus) {
      return { success: false, error: 'Bus not found' };
    }

    if (bus.assignedRouteId !== null) {
      return {
        success: false,
        error: `Bus is already assigned to route: ${bus.assignedRouteId}. Unassign it first.`
      };
    }

    const updatedBus = db.updateBus(id, { assignedRouteId: routeId });
    return { success: true, bus: updatedBus };
  }

  unassign(id: string): { success: boolean; bus?: Bus; error?: string } {
    const bus = db.getBusById(id);

    if (!bus) {
      return { success: false, error: 'Bus not found' };
    }

    if (bus.assignedRouteId === null) {
      return { success: false, error: 'Bus is not assigned to any route' };
    }

    const updatedBus = db.updateBus(id, { assignedRouteId: null });
    return { success: true, bus: updatedBus };
  }
}

export const busController = new BusController();
