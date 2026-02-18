import { Station } from './station';
import { Bus } from './bus';
import { Route } from './route';

export interface Database {
  stations: Station[];
  buses: Bus[];
  routes: Route[];
}
