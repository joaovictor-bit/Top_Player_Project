import request from 'supertest';
import app from '../app.js';

describe('Testes da Aplicação', () => {

    test('GET / deve retornar Hello world', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('msg');
        expect(response.body.msg).toBe("Hello world");
    });

    test('Rota inexistente deve retornar 404', async () => {
        const response = await request(app).get('/rota-inexistente');

        expect(response.statusCode).toBe(404);
    });

});