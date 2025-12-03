import Booking from '../models/booking.model.js';
import Hotel from '../models/hotel.model.js';
import User from '../models/user.model.js';

export const getBookings = async (req, res) => {
	try {
		const bookings = await Booking.findAll({
			include: [
				{
					model: Hotel,
					attributes: [
						'id',
						'name',
						'description',
						'price',
						'address',
						'lat',
						'lon',
					],
				},
				{
					model: User,
					attributes: ['id', 'firstName', 'lastName', 'email'],
				},
			],
		});

		res.json(bookings);
	} catch (error) {
		console.error(error);
		res.status(500).json({ msg: 'Error al obtener reservas' });
	}
};

export const getBookingById = async (req, res) => {
	try {
		const booking = await Booking.findByPk(req.params.id, {
			include: [
				{
					model: Hotel,
					attributes: [
						'id',
						'name',
						'description',
						'price',
						'address',
						'lat',
						'lon',
					],
				},
				{
					model: User,
					attributes: ['id', 'firstName', 'lastName', 'email'],
				},
			],
		});

		if (!booking) return res.status(404).json({ msg: 'Reserva no encontrada' });

		res.json(booking);
	} catch (error) {
		console.error(error);
		res.status(500).json({ msg: 'Error al obtener reserva' });
	}
};

export const createBooking = async (req, res) => {
	try {
		const { userId, hotelId, checkIn, checkOut } = req.body;

		if (new Date(checkIn) >= new Date(checkOut)) {
			return res
				.status(400)
				.json({ msg: 'checkIn debe ser menor que checkOut' });
		}

		const booking = await Booking.create({
			userId,
			hotelId,
			checkIn,
			checkOut,
		});

		res.status(201).json({
			msg: 'Reserva creada correctamente',
			booking,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ msg: 'Error al crear reserva' });
	}
};

export const updateBooking = async (req, res) => {
	try {
		const { checkIn, checkOut } = req.body;

		if (checkIn && checkOut && new Date(checkIn) >= new Date(checkOut)) {
			return res
				.status(400)
				.json({ msg: 'checkIn debe ser menor que checkOut' });
		}

		const booking = await Booking.findByPk(req.params.id);

		if (!booking) return res.status(404).json({ msg: 'Reserva no encontrada' });

		await booking.update(req.body);

		res.json({ msg: 'Reserva actualizada correctamente', booking });
	} catch (error) {
		console.error(error);
		res.status(500).json({ msg: 'Error al actualizar reserva' });
	}
};

export const deleteBooking = async (req, res) => {
	try {
		const booking = await Booking.findByPk(req.params.id);

		if (!booking) return res.status(404).json({ msg: 'Reserva no encontrada' });

		await booking.destroy();

		res.json({ msg: 'Reserva eliminada correctamente' });
	} catch (error) {
		console.error(error);
		res.status(500).json({ msg: 'Error al eliminar reserva' });
	}
};
