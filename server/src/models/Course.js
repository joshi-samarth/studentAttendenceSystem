import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Course = sequelize.define('Course', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    course_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    course_code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    faculty_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
});

Course.belongsTo(User, { foreignKey: 'faculty_id', as: 'faculty' });

export default Course;