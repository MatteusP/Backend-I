const { DataTypes, Model } = require('sequelize');
const sequelize = require('./serverRelacional.js');

class Participante extends Model { }

Participante.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    telefone: { type: DataTypes.STRING },
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em',
  },
);

class Espaco extends Model { }

Espaco.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    nome: { type: DataTypes.STRING, allowNull: false },
    localizacao: { type: DataTypes.STRING, allowNull: false },
    capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em',
  },
);

class Reserva extends Model { }

Reserva.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    data_uso: { type: DataTypes.DATE, allowNull: false },
    periodo: { type: DataTypes.STRING, allowNull: false },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' },
    equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false },
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em',
  },
);

Participante.hasMany(Reserva, {
  onDelete: 'CASCADE',
  onUpdate: 'RESTRICT',
  foreignKey: {
    name: 'participante_id',
    allowNull: false,
  },
});
Reserva.belongsTo(Participante, {
  foreignKey: {
    name: 'participante_id',
  },
});

Espaco.hasMany(Reserva, {
  onDelete: 'CASCADE',
  onUpdate: 'RESTRICT',
  foreignKey: {
    name: 'espaco_id',
    allowNull: false,
  },
});
Reserva.belongsTo(Espaco, {
  foreignKey: {
    name: 'espaco_id',
  },
});

sequelize.sync().then(() => {
  console.log('Modelos sincronizados com o banco de dados relacional.');
}).catch((error) => {
  console.error('Erro ao sincronizar modelos com o banco de dados relacional: ', error);
});

module.exports = { Participante, Espaco, Reserva };
