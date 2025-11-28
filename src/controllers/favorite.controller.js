import { catchError } from '../middlewares/catchError.js';
import Favorite from '../models/favorite.model.js';
import User from '../models/user.model.js';
import Hotel from '../models/hotel.model.js';

export const getAll = catchError(async (req, res) => {
	const { hotelId, userId, limit = 20, offset = 0 } = req.query;
	const where = {};
	if (hotelId) where.hotelId = hotelId;
	if (userId) where.userId = userId;
	const results = await Favorite.findAll({
		limit,
		offset,
		include: [
			{ model: Hotel },
			{ model: User, attributes: { exclude: ['password'] } },
		],
		where,
	});

	const total = await Favorite.count({ where });
	return res.json({ total, results });
});

export const create = catchError(async (req, res) => {
	const { rate, hotelId } = req.body;
	const { user } = req.user;
	const userId = user.id;
	const result = await Favorite.create({ rate, hotelId, userId });
	return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
	const { id } = req.params;
	const result = await Favorite.findByPk(id, {
		include: [
			{ model: Hotel },
			{ model: User, attributes: { exclude: ['password'] } },
		],
	});
	if (!result) return res.sendStatus(404);
	return res.json(result);
});

export const remove = catchError(async (req, res) => {
	const { id } = req.params;
	await Favorite.destroy({ where: { id } });
	return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
	const { id } = req.params;
	const result = await Favorite.update(req.body, {
		where: { id },
		returning: true,
	});
	if (result[0] === 0) return res.sendStatus(404);
	return res.json(result[1][0]);
});
