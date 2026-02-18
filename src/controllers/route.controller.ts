import { v4 as uuidv4 } from 'uuid';
import { db } from '../data/database';
import { Route, RouteWithStations, CreateRouteDto } from '../types';

export class RouteController {
  getAll(): RouteWithStations[] {
    const routes = db.getAllRoutes();

    return routes.map(route => this.enrichWithStations(route)).filter(
      (r): r is RouteWithStations => r !== null
    );
  }

  getById(id: string): RouteWithStations | undefined {
    const route = db.getRouteById(id);
    if (!route) return undefined;

    const enriched = this.enrichWithStations(route);
    return enriched || undefined;
  }

  create(dto: CreateRouteDto): RouteWithStations {
    const newRoute: Route = {
      id: uuidv4(),
      stationAId: dto.stationAId,
      stationBId: dto.stationBId
    };

    db.createRoute(newRoute);

    return this.enrichWithStations(newRoute)!;
  }

  private enrichWithStations(route: Route): RouteWithStations | null {
    const stationA = db.getStationById(route.stationAId);
    const stationB = db.getStationById(route.stationBId);

    if (!stationA || !stationB) return null;

    return {
      ...route,
      stationA,
      stationB
    };
  }
}

export const routeController = new RouteController();
