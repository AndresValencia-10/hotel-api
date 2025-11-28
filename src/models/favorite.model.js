import db from '../db/connect.js';
import { DataTypes } from 'sequelize';
import User from './user.model.js';
import Hotel from './hotel.model.js';

const Favorite = db.define('favorite', {
	rate: {
		type: DataTypes.INTEGER,
		allowNull: false,
	},
});

User.hasMany(Favorite);
Favorite.belongsTo(User);

Hotel.hasMany(Favorite);
Favorite.belongsTo(Hotel);

export default Favorite;
