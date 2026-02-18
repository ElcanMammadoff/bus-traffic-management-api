import request from 'supertest';
import app from '../src/app';
import { db } from '../src/data/database';

describe('Bus API', () => {
  beforeEach(() => {
    db.reset();
  });

  describe('GET /api/buses', () => {
    it('should return all buses', async () => {
      const response = await request(app).get('/api/buses');

      expect(response.status).toBe(200);
      expect(response.body.data).toBeDefined();
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('GET /api/buses/:id', () => {
    it('should return a bus by ID', async () => {
      const response = await request(app).get('/api/buses/bus-1');

      expect(response.status).toBe(200);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.id).toBe('bus-1');
    });

    it('should return 404 for non-existent bus', async () => {
      const response = await request(app).get('/api/buses/non-existent');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Bus not found');
    });
  });

  describe('POST /api/buses', () => {
    it('should create a new bus', async () => {
      const newBus = {
        model: 'Test Bus Model',
        passengersLimit: 30
      };

      const response = await request(app)
        .post('/api/buses')
        .send(newBus);

      expect(response.status).toBe(201);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.model).toBe('Test Bus Model');
      expect(response.body.data.passengersLimit).toBe(30);
      expect(response.body.data.assignedRouteId).toBeNull();
    });

    it('should return 400 for invalid passengersLimit', async () => {
      const invalidBus = {
        model: 'Test Bus',
        passengersLimit: -5
      };

      const response = await request(app)
        .post('/api/buses')
        .send(invalidBus);

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation failed');
    });

    it('should return 400 for missing model', async () => {
      const invalidBus = {
        passengersLimit: 30
      };

      const response = await request(app)
        .post('/api/buses')
        .send(invalidBus);

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation failed');
    });
  });

  describe('PUT /api/buses/:id', () => {
    it('should update a bus', async () => {
      const updates = {
        model: 'Updated Model',
        passengersLimit: 60
      };

      const response = await request(app)
        .put('/api/buses/bus-1')
        .send(updates);

      expect(response.status).toBe(200);
      expect(response.body.data.model).toBe('Updated Model');
      expect(response.body.data.passengersLimit).toBe(60);
    });

    it('should return 404 for non-existent bus', async () => {
      const updates = { model: 'Updated' };

      const response = await request(app)
        .put('/api/buses/non-existent')
        .send(updates);

      expect(response.status).toBe(404);
    });

    it('should return 400 for invalid update data', async () => {
      const updates = { passengersLimit: 0 };

      const response = await request(app)
        .put('/api/buses/bus-1')
        .send(updates);

      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/buses/:id', () => {
    it('should delete a bus', async () => {
      const response = await request(app).delete('/api/buses/bus-1');

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Bus deleted successfully');

      const getResponse = await request(app).get('/api/buses/bus-1');
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 for non-existent bus', async () => {
      const response = await request(app).delete('/api/buses/non-existent');

      expect(response.status).toBe(404);
    });

    it('should return 400 when deleting an assigned bus', async () => {
      await request(app)
        .post('/api/buses/bus-1/assign')
        .send({ routeId: 'route-1' });

      const response = await request(app).delete('/api/buses/bus-1');

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Cannot delete an assigned bus');
    });
  });

  describe('POST /api/buses/:id/assign', () => {
    it('should assign a bus to a route', async () => {
      const response = await request(app)
        .post('/api/buses/bus-1/assign')
        .send({ routeId: 'route-1' });

      expect(response.status).toBe(200);
      expect(response.body.data.assignedRouteId).toBe('route-1');
    });

    it('should return 400 if bus is already assigned', async () => {
      await request(app)
        .post('/api/buses/bus-1/assign')
        .send({ routeId: 'route-1' });

      const response = await request(app)
        .post('/api/buses/bus-1/assign')
        .send({ routeId: 'route-2' });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Bus is already assigned to a route');
    });

    it('should return 400 for non-existent route', async () => {
      const response = await request(app)
        .post('/api/buses/bus-1/assign')
        .send({ routeId: 'non-existent' });

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent bus', async () => {
      const response = await request(app)
        .post('/api/buses/non-existent/assign')
        .send({ routeId: 'route-1' });

      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/buses/:id/unassign', () => {
    it('should unassign a bus from a route', async () => {
      await request(app)
        .post('/api/buses/bus-1/assign')
        .send({ routeId: 'route-1' });

      const response = await request(app)
        .post('/api/buses/bus-1/unassign');

      expect(response.status).toBe(200);
      expect(response.body.data.assignedRouteId).toBeNull();
    });

    it('should return 400 if bus is not assigned', async () => {
      const response = await request(app)
        .post('/api/buses/bus-1/unassign');

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Bus is not assigned to any route');
    });

    it('should return 404 for non-existent bus', async () => {
      const response = await request(app)
        .post('/api/buses/non-existent/unassign');

      expect(response.status).toBe(404);
    });
  });
});
