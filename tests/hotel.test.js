import supertest from 'supertest';
import app from '../src/app.js';

let id;
let token;

beforeAll(async () => {
	const data = { email: 'john@example.com', password: 'pass1234' };
	const res = await supertest(app).post('/users/login').send(data);
	token = res.body.token;
	console.log(res.body);
});

test('POST /hotels - Crear un hotel', async () => {
	const body = {
		name: 'Hotel Nature',
		description: 'A beautiful hotel surrounded by nature.',
		price: 150.0,
		address: '123 Forest Lane, Green City',
		lat: 45.12345,
		lon: -123.12345,
		cityId: 3,
	};
	const res = await supertest(app)
		.post('/hotels')
		.send(body)
		.set('Authorization', `Bearer ${token}`);
	id = res.body.id;
	expect(res.status).toBe(201);
	expect(res.body).toHaveProperty('id');
	expect(res.body.name).toBe(body.name);
	console.log('Body: ', res.body);
});

test('GET /hotels - Obtener todas los hoteles', async () => {
	const res = await supertest(app).get('/hotels');
	expect(res.status).toBe(200);
	expect(res.body).toBeInstanceOf(Array);
	console.log(res.body);
});

test('PUT /hotels/:id - Actualizar el hotel', async () => {
	const body = {
		name: 'Hotel Nature - Updated',
		description: 'A beautiful hotel surrounded by nature.',
		price: 150.0,
		address: '123 Forest Lane, Green City',
		lat: 45.12345,
		lon: -123.12345,
		cityId: 3,
	};
	const res = await supertest(app)
		.put(`/hotels/${id}`)
		.send(body)
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(200);
	expect(res.body.name).toBe(body.name);
	console.log('Body: ', res.body);
});

test('DELETE /hotels/:id - Eliminar hotel por ID', async () => {
	const res = await supertest(app)
		.delete(`/hotels/${id}`)
		.set('Authorization', `Bearer ${token}`);
	expect(res.status).toBe(204);
});
