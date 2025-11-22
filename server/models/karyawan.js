'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Karyawan extends Model {
    static associate(models) {
      // define association here
    }
  }
  Karyawan.init({
    nama: DataTypes.STRING,
    umur: DataTypes.INTEGER,
    gelar: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Karyawan',
  });
  return Karyawan;
};