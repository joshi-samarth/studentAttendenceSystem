import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Course from './Course.js';

const Class = sequelize.define('Class', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    course_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Course,
            key: 'id',
        },
    },
    class_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
});

Class.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });

export default Class;