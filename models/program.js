'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class program extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      models.program.belongsTo(models.university, { foreignKey: 'university_id' });
      // define association here
    }
  }
  program.init({
    university_id: DataTypes.INTEGER,
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    degree_level: DataTypes.STRING,
    duration: DataTypes.STRING,
    tuition_fee: DataTypes.DECIMAL,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'program',
  });
  return program;
};