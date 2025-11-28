import db from '../db/connect.js';
import { DataTypes } from 'sequelize';
import Category from './category.model.js';

const Hotel = db.define('hotel', {
	name: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	description: {
		type: DataTypes.TEXT,
		allowNull: false,
	},
	price: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	address: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	lat: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
	lon: {
		type: DataTypes.FLOAT,
		allowNull: false,
	},
});

Category.hasMany(Hotel);
Hotel.belongsTo(Category);

export default Hotel;
