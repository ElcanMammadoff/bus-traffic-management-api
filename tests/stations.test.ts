import request from 'supertest';
import app from '../src/app';
import { db } from '../src/data/database';

describe('Station API', () => {
  beforeEach(() => {
    db.reset();
  });

  describe('GET /api/stations', () => {
    it('should return all stations', async () => {
      const response = await request(app).get('/api/stations');

      expect(response.status).toBe(200);
      expect(response.body.data).toBeDefined();
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThanOrEqual(5);
    });

    it('should return stations with correct properties', async () => {
      const response = await request(app).get('/api/stations');

      const station = response.body.data[0];
      expect(station).toHaveProperty('id');
      expect(station).toHaveProperty('name');
      expect(station).toHaveProperty('latitude');
      expect(station).toHaveProperty('longitude');
    });
  });

  describe('GET /api/stations/:id', () => {
    it('should return a station by ID', async () => {
      const response = await request(app).get('/api/stations/station-1');

      expect(response.status).toBe(200);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.id).toBe('station-1');
      expect(response.body.data.name).toBe('Central Station');
    });

    it('should return 404 for non-existent station', async () => {
      const response = await request(app).get('/api/stations/non-existent');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Station not found');
    });
  });
});
