export interface Station {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

export interface CreateStationDto {
  name: string;
  latitude: number;
  longitude: number;
}
