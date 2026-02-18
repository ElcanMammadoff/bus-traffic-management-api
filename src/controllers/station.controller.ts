import { db } from '../data/database';
import { Station } from '../types';

export class StationController {
  getAll(): Station[] {
    return db.getAllStations();
  }

  getById(id: string): Station | undefined {
    return db.getStationById(id);
  }
}

export const stationController = new StationController();
