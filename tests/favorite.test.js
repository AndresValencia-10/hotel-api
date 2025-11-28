import supertest from 'supertest';
import app from '../src/app.js';

let id;
let token;

beforeAll(async () => {
	const data = { email: 'john@example.com', password: 'pass1234' };
	const res = await supertest(app).post('/users/login').send(data);
	token = res.body.token;
});

test('POST /favorites - Crear un favorito', async () => {
	const body = { rate: 4, userId: 12, hotelId: 10 };
	const res = await supertest(app)
		.post('/favorites')
		.send(body)
		.set('Authorization', `Bearer ${token}`);
	id = res.body.id;
	expect(res.status).toBe(201);
	expect(res.body).toHaveProperty('id');
	expect(res.body.name).toBe(body.name);
	console.log('Body: ', res.body);
});

test('GET /favorites - Obtener todas los favoritos', async () => {
	const res = await supertest(app)
		.get('/favorites')
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(200);
	expect(res.body).toBeInstanceOf(Array);
	console.log(res.body);
});

test('PUT /favorites/:id - Actualizar favoritos', async () => {
	const body = { rate: 5, userId: 12, hotelId: 10 };
	const res = await supertest(app)
		.put(`/favorites/${id}`)
		.send(body)
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(200);
	expect(res.body.name).toBe(body.name);
	console.log('Body: ', res.body);
});

test('DELETE /favorites/:id - Eliminar favorito por ID', async () => {
	const res = await supertest(app)
		.delete(`/favorites/${id}`)
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(204);
});
