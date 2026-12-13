const Equipamento = require('../model/modeloNaoRelacional.js');

exports.detalhes = async function (req, res) {
  var id = req.params.id;
  const equipamento = await Equipamento.findById(id);

  if (!equipamento) {
    return res.redirect('/');
  }

  var listaDetalhes = [];
  if (equipamento.detalhes) {
    for (var chave in equipamento.detalhes) {
      if (Object.prototype.hasOwnProperty.call(equipamento.detalhes, chave)) {
        listaDetalhes.push({
          chave: chave,
          valor: equipamento.detalhes[chave]
        });
      }
    }
  }

  const contexto = {
    titulo_pagina: 'Detalhes do Equipamento',
    id: String(equipamento._id),
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    quantidade_disponivel: equipamento.quantidade_disponivel,
    detalhes: listaDetalhes
  };

  res.render('detalhesEquipamento', contexto);
};

exports.altera_quantidade_get = async function (req, res) {
  var id = req.params.id;
  const equipamento = await Equipamento.findById(
    id,
    { nome: 1, quantidade_disponivel: 1 }
  );

  if (!equipamento) {
    return res.redirect('/');
  }

  const contexto = {
    titulo_pagina: 'Alteração de Quantidade Disponível',
    id: String(equipamento._id),
    nome: equipamento.nome,
    quantidade_disponivel: equipamento.quantidade_disponivel
  };

  res.render('alteraQuantidade', contexto);
};

exports.altera_quantidade_post = async function (req, res) {
  var id = req.params.id;
  var novaQuantidade = Number(req.body.quantidade_disponivel);

  if (isNaN(novaQuantidade) || novaQuantidade < 0) {
    novaQuantidade = 0;
  }

  await Equipamento.updateOne(
    { _id: id },
    { quantidade_disponivel: novaQuantidade }
  );

  res.redirect('/equipamento/detalhes/' + id);
};

exports.dashboard = async function (req, res) {
  const total = await Equipamento.countDocuments({});
  const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
  const baixa_disponibilidade = await Equipamento.countDocuments({
    quantidade_disponivel: { $gt: 0, $lt: 3 }
  });
  const disponiveis_3_ou_mais = await Equipamento.countDocuments({
    quantidade_disponivel: { $gte: 3 }
  });
  const total_audio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
  const total_video = await Equipamento.countDocuments({ categoria: 'VIDEO' });
  const total_informatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });

  const contexto = {
    titulo_pagina: 'Dashboard de Equipamentos',
    total: total,
    indisponiveis: indisponiveis,
    baixa_disponibilidade: baixa_disponibilidade,
    disponiveis_3_ou_mais: disponiveis_3_ou_mais,
    total_audio: total_audio,
    total_video: total_video,
    total_informatica: total_informatica
  };

  res.render('dashboardEquipamentos', contexto);
};
