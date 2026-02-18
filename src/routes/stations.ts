import { Router, Request, Response } from 'express';
import { stationController } from '../controllers';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const stations = stationController.getAll();
  res.json({ data: stations });
});

router.get('/:id', (req: Request, res: Response) => {
  const station = stationController.getById(req.params.id);

  if (!station) {
    res.status(404).json({ error: 'Station not found' });
    return;
  }

  res.json({ data: station });
});

export default router;
