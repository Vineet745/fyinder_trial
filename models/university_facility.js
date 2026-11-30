'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class university_facility extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  university_facility.init({
    university_id: DataTypes.NUMBER,
    facility_id: DataTypes.NUMBER
  }, {
    sequelize,
    modelName: 'university_facility',
  });
  return university_facility;
};