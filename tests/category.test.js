import supertest from 'supertest';
import app from '../src/app.js';

let id;
let token;

beforeAll(async () => {
	const data = { email: 'john@example.com', password: 'pass1234' };
	const res = await supertest(app).post('/users/login').send(data);
	token = res.body.token;
});

test('GET /categories - Obtener todas las categorías', async () => {
	const res = await supertest(app).get('/categories');
	expect(res.status).toBe(200);
	expect(res.body).toBeInstanceOf(Array);
});

test('POST /categories - Crear una categoría', async () => {
	const body = { name: 'Tech' };
	const res = await supertest(app)
		.post('/categories')
		.send(body)
		.set('Authorization', `Bearer ${token}`);
	id = res.body.id;
	expect(res.status).toBe(201);
	expect(res.body).toHaveProperty('id');
	expect(res.body.name).toBe(body.name);
	console.log('Body: ', res.body);
});

test('PUT /categories/:id - Actualizar la categoría', async () => {
	const body = { name: 'Nature' };
	const res = await supertest(app)
		.put(`/categories/${id}`)
		.send(body)
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(200);
	expect(res.body.name).toBe(body.name);
	console.log('Body: ', res.body);
});

test('DELETE /categories/:id - Eliminar categoría por ID', async () => {
	const res = await supertest(app)
		.delete(`/categories/${id}`)
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(204);
});
