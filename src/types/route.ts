import { Station } from './station';

export interface Route {
  id: string;
  stationAId: string;
  stationBId: string;
}

export interface RouteWithStations extends Route {
  stationA: Station;
  stationB: Station;
}

export interface CreateRouteDto {
  stationAId: string;
  stationBId: string;
}
