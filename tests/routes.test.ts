import request from 'supertest';
import app from '../src/app';
import { db } from '../src/data/database';

describe('Route API', () => {
  beforeEach(() => {
    db.reset();
  });

  describe('GET /api/routes', () => {
    it('should return all routes', async () => {
      const response = await request(app).get('/api/routes');

      expect(response.status).toBe(200);
      expect(response.body.data).toBeDefined();
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThanOrEqual(10);
    });

    it('should return routes with station details', async () => {
      const response = await request(app).get('/api/routes');

      const route = response.body.data[0];
      expect(route).toHaveProperty('id');
      expect(route).toHaveProperty('stationAId');
      expect(route).toHaveProperty('stationBId');
      expect(route).toHaveProperty('stationA');
      expect(route).toHaveProperty('stationB');
      expect(route.stationA).toHaveProperty('name');
      expect(route.stationB).toHaveProperty('name');
    });
  });

  describe('GET /api/routes/:id', () => {
    it('should return a route by ID', async () => {
      const response = await request(app).get('/api/routes/route-1');

      expect(response.status).toBe(200);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.id).toBe('route-1');
      expect(response.body.data.stationA).toBeDefined();
      expect(response.body.data.stationB).toBeDefined();
    });

    it('should return 404 for non-existent route', async () => {
      const response = await request(app).get('/api/routes/non-existent');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Route not found');
    });
  });

  describe('POST /api/routes', () => {
    it('should create a new route', async () => {
      const newRoute = {
        stationAId: 'station-6',
        stationBId: 'station-7'
      };

      const response = await request(app)
        .post('/api/routes')
        .send(newRoute);

      expect(response.status).toBe(201);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.stationAId).toBe('station-6');
      expect(response.body.data.stationBId).toBe('station-7');
      expect(response.body.data.stationA.name).toBe('Airport Terminal');
      expect(response.body.data.stationB.name).toBe('University Campus');
    });

    it('should return 400 for duplicate route', async () => {
      const duplicateRoute = {
        stationAId: 'station-1',
        stationBId: 'station-2'
      };

      const response = await request(app)
        .post('/api/routes')
        .send(duplicateRoute);

      expect(response.status).toBe(400);
      expect(response.body.details).toContain('route: A route between these stations already exists');
    });

    it('should return 400 for reverse duplicate route (A-B = B-A)', async () => {
      const reverseRoute = {
        stationAId: 'station-2',
        stationBId: 'station-1'
      };

      const response = await request(app)
        .post('/api/routes')
        .send(reverseRoute);

      expect(response.status).toBe(400);
      expect(response.body.details).toContain('route: A route between these stations already exists');
    });

    it('should return 400 for same station A and B', async () => {
      const sameStationRoute = {
        stationAId: 'station-1',
        stationBId: 'station-1'
      };

      const response = await request(app)
        .post('/api/routes')
        .send(sameStationRoute);

      expect(response.status).toBe(400);
      expect(response.body.details).toContain('stationBId: Station B must be different from Station A');
    });

    it('should return 400 for non-existent station A', async () => {
      const invalidRoute = {
        stationAId: 'non-existent',
        stationBId: 'station-1'
      };

      const response = await request(app)
        .post('/api/routes')
        .send(invalidRoute);

      expect(response.status).toBe(400);
      expect(response.body.details).toContain('stationAId: Station A does not exist');
    });

    it('should return 400 for non-existent station B', async () => {
      const invalidRoute = {
        stationAId: 'station-1',
        stationBId: 'non-existent'
      };

      const response = await request(app)
        .post('/api/routes')
        .send(invalidRoute);

      expect(response.status).toBe(400);
      expect(response.body.details).toContain('stationBId: Station B does not exist');
    });
  });
});
