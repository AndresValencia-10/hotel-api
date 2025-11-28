import db from '../db/connect.js';
import { DataTypes } from 'sequelize';

const Category = db.define('category', {
	name: {
		type: DataTypes.STRING,
		allowNull: false,
	},
});

export default Category;
