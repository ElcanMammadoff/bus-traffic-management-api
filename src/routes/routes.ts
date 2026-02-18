import { Router, Request, Response } from 'express';
import { routeController } from '../controllers';
import { CreateRouteDto } from '../types';
import { validateCreateRoute } from '../middleware/validation';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const routes = routeController.getAll();
  res.json({ data: routes });
});

router.get('/:id', (req: Request, res: Response) => {
  const route = routeController.getById(req.params.id);

  if (!route) {
    res.status(404).json({ error: 'Route not found' });
    return;
  }

  res.json({ data: route });
});

router.post('/', validateCreateRoute, (req: Request, res: Response) => {
  const body = req.body as CreateRouteDto;
  const newRoute = routeController.create(body);
  res.status(201).json({ data: newRoute, message: 'Route created successfully' });
});

export default router;
