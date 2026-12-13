const Sequelize = require('sequelize');
const Op = Sequelize.Op;

const modelosRelacional = require('../model/modelosRelacional.js');
const Participante = modelosRelacional.Participante;
const Espaco = modelosRelacional.Espaco;
const Reserva = modelosRelacional.Reserva;

const Equipamento = require('../model/modeloNaoRelacional.js');

function converterDataFormulario(dataTexto) {
  var partes = String(dataTexto).split('-');
  return new Date(
    Number(partes[0]),
    Number(partes[1]) - 1,
    Number(partes[2]),
    12,
    0,
    0
  );
}

async function alterarStatus(req, res, novoStatus) {
  await Reserva.update(
    { status: novoStatus },
    { where: { id: req.params.id } }
  );
  res.redirect('/reserva/gerenciar');
}

exports.cria_get = async function (req, res) {
  var id = req.params.id;
  const equipamento = await Equipamento.findById(
    id,
    { nome: 1, categoria: 1, quantidade_disponivel: 1 }
  );

  if (!equipamento) {
    return res.redirect('/');
  }

  var disponivel = equipamento.quantidade_disponivel > 0;
  var listaEspacos = [];

  if (disponivel) {
    const espacos = await Espaco.findAll({
      order: [['nome', 'ASC']]
    });
    for (var i = 0; i < espacos.length; i++) {
      listaEspacos.push({
        id: espacos[i].dataValues.id,
        nome: espacos[i].dataValues.nome,
        localizacao: espacos[i].dataValues.localizacao
      });
    }
  }

  const contexto = {
    titulo_pagina: 'Realização de Reserva',
    id: String(equipamento._id),
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    quantidade_disponivel: equipamento.quantidade_disponivel,
    disponivel: disponivel,
    espacos: listaEspacos
  };

  res.render('criaReserva', contexto);
};

exports.cria_post = async function (req, res) {
  var id = req.params.id;
  const equipamento = await Equipamento.findById(
    id,
    { nome: 1, categoria: 1, quantidade_disponivel: 1 }
  );

  if (!equipamento) {
    return res.redirect('/');
  }

  if (equipamento.quantidade_disponivel <= 0) {
    return res.render('criaReserva', {
      titulo_pagina: 'Realização de Reserva',
      id: String(equipamento._id),
      nome: equipamento.nome,
      categoria: equipamento.categoria,
      quantidade_disponivel: equipamento.quantidade_disponivel,
      disponivel: false,
      espacos: []
    });
  }

  var quantidade = Number(req.body.quantidade);
  if (isNaN(quantidade) || quantidade < 1) {
    quantidade = 1;
  } else if (quantidade > equipamento.quantidade_disponivel) {
    quantidade = equipamento.quantidade_disponivel;
  }

  var participante = await Participante.findOne({
    where: { email: 'ana.martins@centro.com' }
  });
  if (!participante) {
    participante = await Participante.findOne();
  }

  const espaco = await Espaco.findByPk(req.body.espaco_id);
  if (!participante || !espaco) {
    return res.redirect('/');
  }

  var dataUso = converterDataFormulario(req.body.data_uso);

  const novaReserva = await Reserva.create({
    data_uso: dataUso,
    periodo: req.body.periodo,
    quantidade: quantidade,
    status: 'PENDENTE',
    equipamento_mongodb_id: String(equipamento._id),
    participante_id: participante.dataValues.id,
    espaco_id: espaco.dataValues.id
  });

  const contexto = {
    titulo_pagina: 'Reserva Realizada',
    nome_participante: participante.dataValues.nome,
    nome_equipamento: equipamento.nome,
    nome_espaco: espaco.dataValues.nome,
    data_uso: novaReserva.dataValues.data_uso.toLocaleDateString('pt-BR'),
    periodo: novaReserva.dataValues.periodo,
    quantidade: novaReserva.dataValues.quantidade,
    status: novaReserva.dataValues.status
  };

  res.render('confirmaReserva', contexto);
};

exports.gerencia = async function (req, res) {
  const reservas = await Reserva.findAll({
    where: {
      status: { [Op.in]: ['PENDENTE', 'CONFIRMADA', 'CANCELADA'] }
    },
    order: [
      ['criada_em', 'DESC'],
      ['id', 'DESC']
    ]
  });

  var listaReservas = [];
  for (var i = 0; i < reservas.length; i++) {
    var reserva = reservas[i];
    var participante = await reserva.getParticipante();
    var espaco = await reserva.getEspaco();
    var equipamento = await Equipamento.findById(
      reserva.dataValues.equipamento_mongodb_id,
      { nome: 1 }
    );

    listaReservas.push({
      id: reserva.dataValues.id,
      data_reserva: reserva.dataValues.criada_em.toLocaleDateString('pt-BR'),
      participante_nome: participante ? participante.dataValues.nome : '',
      espaco_nome: espaco ? espaco.dataValues.nome : '',
      equipamento_nome: equipamento ? equipamento.nome : 'Equipamento removido',
      data_uso: reserva.dataValues.data_uso.toLocaleDateString('pt-BR'),
      periodo: reserva.dataValues.periodo,
      quantidade: reserva.dataValues.quantidade,
      status: reserva.dataValues.status,
      ultima_atualizacao: reserva.dataValues.atualizada_em.toLocaleDateString('pt-BR')
    });
  }

  const espacos = await Espaco.findAll({
    order: [['nome', 'ASC']]
  });

  var reservasPorEspaco = [];
  for (var j = 0; j < espacos.length; j++) {
    var espacoAtual = espacos[j];
    var qtdReservas = await espacoAtual.countReservas();
    reservasPorEspaco.push({
      nome: espacoAtual.dataValues.nome,
      quantidade_reservas: qtdReservas
    });
  }

  const contexto = {
    titulo_pagina: 'Gerenciamento de Reservas',
    reservas: listaReservas,
    reservas_por_espaco: reservasPorEspaco
  };

  res.render('gerenciaReservas', contexto);
};

exports.marcar_pendente = async function (req, res) {
  await alterarStatus(req, res, 'PENDENTE');
};

exports.confirmar = async function (req, res) {
  await alterarStatus(req, res, 'CONFIRMADA');
};

exports.cancelar = async function (req, res) {
  await alterarStatus(req, res, 'CANCELADA');
};
