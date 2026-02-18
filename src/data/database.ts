import { Database, Station, Bus, Route } from '../types';

// Seed data for stations
const seedStations: Station[] = [
  { id: 'station-1', name: 'Central Station', latitude: 40.7128, longitude: -74.0060 },
  { id: 'station-2', name: 'North Terminal', latitude: 40.7580, longitude: -73.9855 },
  { id: 'station-3', name: 'South Hub', latitude: 40.6892, longitude: -74.0445 },
  { id: 'station-4', name: 'East Plaza', latitude: 40.7282, longitude: -73.7949 },
  { id: 'station-5', name: 'West End', latitude: 40.7489, longitude: -74.0025 },
  { id: 'station-6', name: 'Airport Terminal', latitude: 40.6413, longitude: -73.7781 },
  { id: 'station-7', name: 'University Campus', latitude: 40.8075, longitude: -73.9626 }
];

// Seed data for routes
const seedRoutes: Route[] = [
  { id: 'route-1', stationAId: 'station-1', stationBId: 'station-2' },
  { id: 'route-2', stationAId: 'station-1', stationBId: 'station-3' },
  { id: 'route-3', stationAId: 'station-1', stationBId: 'station-4' },
  { id: 'route-4', stationAId: 'station-2', stationBId: 'station-5' },
  { id: 'route-5', stationAId: 'station-2', stationBId: 'station-7' },
  { id: 'route-6', stationAId: 'station-3', stationBId: 'station-6' },
  { id: 'route-7', stationAId: 'station-4', stationBId: 'station-6' },
  { id: 'route-8', stationAId: 'station-5', stationBId: 'station-7' },
  { id: 'route-9', stationAId: 'station-1', stationBId: 'station-5' },
  { id: 'route-10', stationAId: 'station-3', stationBId: 'station-4' }
];

// Seed data for buses
const seedBuses: Bus[] = [
  { id: 'bus-1', model: 'Mercedes-Benz Citaro', passengersLimit: 45, assignedRouteId: null },
  { id: 'bus-2', model: 'Volvo 7900 Electric', passengersLimit: 50, assignedRouteId: null },
  { id: 'bus-3', model: 'MAN Lion\'s City', passengersLimit: 40, assignedRouteId: null },
  { id: 'bus-4', model: 'Scania Citywide', passengersLimit: 55, assignedRouteId: null }
];

// In-memory database
class InMemoryDatabase {
  private data: Database;

  constructor() {
    this.data = {
      stations: [...seedStations],
      buses: [...seedBuses],
      routes: [...seedRoutes]
    };
  }

  // Station methods
  getAllStations(): Station[] {
    return [...this.data.stations];
  }

  getStationById(id: string): Station | undefined {
    return this.data.stations.find(s => s.id === id);
  }

  // Bus methods
  getAllBuses(): Bus[] {
    return [...this.data.buses];
  }

  getBusById(id: string): Bus | undefined {
    return this.data.buses.find(b => b.id === id);
  }

  createBus(bus: Bus): Bus {
    this.data.buses.push(bus);
    return bus;
  }

  updateBus(id: string, updates: Partial<Bus>): Bus | undefined {
    const index = this.data.buses.findIndex(b => b.id === id);
    if (index === -1) return undefined;

    this.data.buses[index] = { ...this.data.buses[index], ...updates };
    return this.data.buses[index];
  }

  deleteBus(id: string): boolean {
    const index = this.data.buses.findIndex(b => b.id === id);
    if (index === -1) return false;

    this.data.buses.splice(index, 1);
    return true;
  }

  // Route methods
  getAllRoutes(): Route[] {
    return [...this.data.routes];
  }

  getRouteById(id: string): Route | undefined {
    return this.data.routes.find(r => r.id === id);
  }

  routeExists(stationAId: string, stationBId: string): boolean {
    return this.data.routes.some(
      r => (r.stationAId === stationAId && r.stationBId === stationBId) ||
           (r.stationAId === stationBId && r.stationBId === stationAId)
    );
  }

  createRoute(route: Route): Route {
    this.data.routes.push(route);
    return route;
  }

  // Seed data for testing
  reset(): void {
    this.data = {
      stations: [...seedStations],
      buses: [...seedBuses],
      routes: [...seedRoutes]
    };
  }
}

export const db = new InMemoryDatabase();
export { seedStations, seedBuses, seedRoutes };
