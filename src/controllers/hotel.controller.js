import { Op } from 'sequelize';
import { catchError } from '../middlewares/catchError.js';
import Category from '../models/category.model.js';
import Hotel from '../models/hotel.model.js';
import Image from '../models/image.model.js';
import Favorite from '../models/favorite.model.js';

export const getAll = catchError(async (req, res) => {
	const { name, CategoryId } = req.query;
	const where = {};
	if (name) where.name = { [Op.ilike]: `%${name}%` };
	if (CategoryId) where.CategoryId = CategoryId;
	const hotels = await Hotel.findAll({
		include: [Category, Image, Favorite],
		where,
	});

	hotels.forEach((h) => {
		const favorites = h.favorites;
		const totalRates = favorites.reduce((acc, fav) => (acc += fav.rate), 0);
		const average = favorites.length > 0 ? totalRates / favorites.length : 0;
		h.setDataValue('rating', average);
		delete h.dataValues.favorites;
	});

	return res.json(hotels);
});

export const create = catchError(async (req, res) => {
	const result = await Hotel.create(req.body);
	return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
	const { id } = req.params;
	const result = await Hotel.findByPk(id, { include: [Category, Image] });
	if (!result) return res.sendStatus(404);
	return res.json(result);
});

export const remove = catchError(async (req, res) => {
	const { id } = req.params;
	await Hotel.destroy({ where: { id } });
	return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
	const { id } = req.params;
	const result = await Hotel.update(req.body, {
		where: { id },
		returning: true,
	});
	if (result[0] === 0) return res.sendStatus(404);
	return res.json(result[1][0]);
});
