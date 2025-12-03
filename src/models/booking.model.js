import db from '../db/connect.js';
import { DataTypes } from 'sequelize';
import User from './user.model.js';
import Hotel from './hotel.model.js';

const Booking = db.define('booking', {
	userId: {
		type: DataTypes.INTEGER,
		allowNull: false,
	},
	hotelId: {
		type: DataTypes.INTEGER,
		allowNull: false,
	},
	checkIn: {
		type: DataTypes.DATE,
		allowNull: false,
	},
	checkOut: {
		type: DataTypes.DATE,
		allowNull: false,
	},
});

// Relaciones
User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });

Hotel.hasMany(Booking, { foreignKey: 'hotelId' });
Booking.belongsTo(Hotel, { foreignKey: 'hotelId' });

export default Booking;
