import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Class from './Class.js';
import User from './User.js';

const Attendance = sequelize.define('Attendance', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Class,
            key: 'id',
        },
    },
    student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    status: {
        type: DataTypes.ENUM('present', 'absent'),
        allowNull: false,
    },
});

Attendance.belongsTo(Class, { foreignKey: 'class_id', as: 'class' });
Attendance.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

export default Attendance;