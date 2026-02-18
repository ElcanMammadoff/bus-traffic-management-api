import express, { Application, Request, Response, NextFunction } from 'express';
import swaggerUi from 'swagger-ui-express';
import { busesRouter, stationsRouter, routesRouter } from './routes';
import { swaggerSpec } from './swagger';

const app: Application = express();

// Middleware
app.use(express.json());

// API Routes
app.use('/api/buses', busesRouter);
app.use('/api/stations', stationsRouter);
app.use('/api/routes', routesRouter);

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Bus Traffic Management System API',
    version: '1.0.0',
    documentation: '/api-docs',
    endpoints: {
      buses: '/api/buses',
      stations: '/api/stations',
      routes: '/api/routes'
    }
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

export default app;
