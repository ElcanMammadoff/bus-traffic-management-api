import { Request, Response, NextFunction } from 'express';
import { CreateBusDto, UpdateBusDto, CreateRouteDto, AssignBusDto } from '../types';

import { db } from '../data/database';

interface ValidationError {
  field: string;
  message: string;
}

function sendValidationError(res: Response, errors: ValidationError[]): void {
  res.status(400).json({
    error: 'Validation failed',
    details: errors.map(e => `${e.field}: ${e.message}`)
  });
}

export function validateCreateBus(req: Request, res: Response, next: NextFunction): void {
  const body = req.body as CreateBusDto;
  const errors: ValidationError[] = [];

  if (!body.model || body.model.trim() === '') {
    errors.push({ field: 'model', message: 'Model is required and must be a non-empty string' });
  }

  if (body.passengersLimit === undefined || body.passengersLimit === null) {
    errors.push({ field: 'passengersLimit', message: 'Passengers limit is required' });
  } else if (!Number.isInteger(body.passengersLimit) || body.passengersLimit <= 0) {
    errors.push({ field: 'passengersLimit', message: 'Passengers limit must be a positive integer' });
  }

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
}

export function validateUpdateBus(req: Request, res: Response, next: NextFunction): void {
  const body = req.body as UpdateBusDto;
  const errors: ValidationError[] = [];

  if (body.model !== undefined) {
    if (body.model.trim() === '') {
      errors.push({ field: 'model', message: 'Model must be a non-empty string' });
    }
  }

  if (body.passengersLimit !== undefined) {
    if (!Number.isInteger(body.passengersLimit) || body.passengersLimit <= 0) {
      errors.push({ field: 'passengersLimit', message: 'Passengers limit must be a positive integer' });
    }
  }

  if (Object.keys(body).length === 0) {
    errors.push({ field: 'body', message: 'At least one field must be provided for update' });
  }

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
}

export function validateCreateRoute(req: Request, res: Response, next: NextFunction): void {
  const body = req.body as CreateRouteDto;
  const errors: ValidationError[] = [];

  if (!body.stationAId) {
    errors.push({ field: 'stationAId', message: 'Station A ID is required' });
  }

  if (!body.stationBId) {
    errors.push({ field: 'stationBId', message: 'Station B ID is required' });
  }

  if (body.stationAId && body.stationBId) {
    if (body.stationAId === body.stationBId) {
      errors.push({ field: 'stationBId', message: 'Station B must be different from Station A' });
    }

    const stationA = db.getStationById(body.stationAId);
    const stationB = db.getStationById(body.stationBId);

    if (!stationA) {
      errors.push({ field: 'stationAId', message: 'Station A does not exist' });
    }

    if (!stationB) {
      errors.push({ field: 'stationBId', message: 'Station B does not exist' });
    }

    if (stationA && stationB && db.routeExists(body.stationAId, body.stationBId)) {
      errors.push({ field: 'route', message: 'A route between these stations already exists' });
    }
  }

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
}

export function validateAssignBus(req: Request, res: Response, next: NextFunction): void {
  const body = req.body as AssignBusDto;
  const errors: ValidationError[] = [];

  if (!body.routeId) {
    errors.push({ field: 'routeId', message: 'Route ID is required' });
  } else {
    const route = db.getRouteById(body.routeId);
    if (!route) {
      errors.push({ field: 'routeId', message: 'Route does not exist' });
    }
  }

  if (errors.length > 0) {
    sendValidationError(res, errors);
    return;
  }

  next();
}

