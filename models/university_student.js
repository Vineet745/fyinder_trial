'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class university_student extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  university_student.init({
    university_id: DataTypes.INTEGER,
    user_id: DataTypes.INTEGER,
    enrollment_number: DataTypes.STRING,
    admission_date: DataTypes.DATE,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'university_student',
  });
  return university_student;
};