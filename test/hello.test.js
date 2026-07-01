/**
 * Unit tests for hello endpoint
 */

const request = require('supertest');
const app = require('../src/server');

describe('Hello API Endpoints', () => {
  describe('GET /api/hello', () => {
    it('should return hello message with correct structure', async () => {
      const response = await request(app)
        .get('/api/hello')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('service');
      expect(response.body.message).toBe('hello');
      expect(response.body.service).toBe('ado-smoke-v1');
    });

    it('should return correct JSON structure', async () => {
      const response = await request(app).get('/api/hello');
      
      // Exact match with API contract
      expect(response.body).toEqual({
        message: 'hello',
        service: 'ado-smoke-v1'
      });
    });
  });

  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('service');
      expect(response.body).toHaveProperty('version');
      expect(response.body.status).toBe('healthy');
    });
  });

  describe('GET /', () => {
    it('should return API info', async () => {
      const response = await request(app)
        .get('/')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('version');
      expect(response.body).toHaveProperty('endpoints');
    });
  });

  describe('404 handler', () => {
    it('should return 404 for undefined routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('message');
      expect(response.body.error).toBe('Not Found');
    });
  });
});
