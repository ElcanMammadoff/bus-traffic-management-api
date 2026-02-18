export interface Bus {
  id: string;
  model: string;
  passengersLimit: number;
  assignedRouteId: string | null;
}

export interface CreateBusDto {
  model: string;
  passengersLimit: number;
}

export interface UpdateBusDto {
  model?: string;
  passengersLimit?: number;
}

export interface AssignBusDto {
  routeId: string;
}
