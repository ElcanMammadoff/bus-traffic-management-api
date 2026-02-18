import { Router, Request, Response } from 'express';
import { busController } from '../controllers';
import { CreateBusDto, UpdateBusDto, AssignBusDto } from '../types';
import { validateCreateBus, validateUpdateBus, validateAssignBus } from '../middleware/validation';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const buses = busController.getAll();
  res.json({ data: buses });
});

router.get('/:id', (req: Request, res: Response) => {
  const bus = busController.getById(req.params.id);

  if (!bus) {
    res.status(404).json({ error: 'Bus not found' });
    return;
  }

  res.json({ data: bus });
});

router.post('/', validateCreateBus, (req: Request, res: Response) => {
  const body = req.body as CreateBusDto;
  const newBus = busController.create(body);
  res.status(201).json({ data: newBus, message: 'Bus created successfully' });
});

router.put('/:id', validateUpdateBus, (req: Request, res: Response) => {
  const body = req.body as UpdateBusDto;
  const updatedBus = busController.update(req.params.id, body);

  if (!updatedBus) {
    res.status(404).json({ error: 'Bus not found' });
    return;
  }

  res.json({ data: updatedBus, message: 'Bus updated successfully' });
});

router.delete('/:id', (req: Request, res: Response) => {
  const bus = busController.getById(req.params.id);

  if (!bus) {
    res.status(404).json({ error: 'Bus not found' });
    return;
  }

  if (bus.assignedRouteId !== null) {
    res.status(400).json({
      error: 'Cannot delete an assigned bus',
      details: [`Bus is currently assigned to route: ${bus.assignedRouteId}. Unassign it first.`]
    });
    return;
  }

  busController.delete(req.params.id);
  res.json({ message: 'Bus deleted successfully' });
});

router.post('/:id/assign', validateAssignBus, (req: Request, res: Response) => {
  const body = req.body as AssignBusDto;
  const result = busController.assign(req.params.id, body.routeId);

  if (!result.success) {
    const status = result.error === 'Bus not found' ? 404 : 400;
    res.status(status).json({
      error: result.error === 'Bus not found' ? result.error : 'Bus is already assigned to a route',
      details: result.error !== 'Bus not found' ? [result.error] : undefined
    });
    return;
  }

  res.json({ data: result.bus, message: 'Bus assigned to route successfully' });
});

router.post('/:id/unassign', (req: Request, res: Response) => {
  const result = busController.unassign(req.params.id);

  if (!result.success) {
    const status = result.error === 'Bus not found' ? 404 : 400;
    res.status(status).json({ error: result.error });
    return;
  }

  res.json({ data: result.bus, message: 'Bus unassigned from route successfully' });
});

export default router;
