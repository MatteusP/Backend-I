const modelosRelacional = require('../model/modelosRelacional.js');
const Participante = modelosRelacional.Participante;
const Espaco = modelosRelacional.Espaco;
const Reserva = modelosRelacional.Reserva;

const Equipamento = require('../model/modeloNaoRelacional.js');

function formatarListaEquipamentos(registros) {
  var lista = [];
  for (var i = 0; i < registros.length; i++) {
    lista.push({
      id: String(registros[i]._id),
      nome: registros[i].nome,
      categoria: registros[i].categoria,
      quantidade_disponivel: registros[i].quantidade_disponivel
    });
  }
  return lista;
}

exports.get_tela_principal = async function (req, res) {
  const equipamentos = await Equipamento.find(
    {},
    { nome: 1, categoria: 1, quantidade_disponivel: 1 },
    { sort: { nome: 1 }, limit: 6 }
  );

  const contexto = {
    titulo_pagina: 'Centro de Atividades',
    equipamentos: formatarListaEquipamentos(equipamentos),
    pesquisa_ativa: false,
    termo_pesquisa: ''
  };

  res.render('index', contexto);
};

exports.post_tela_principal = async function (req, res) {
  var termo = '';
  if (req.body.pesquisa) {
    termo = req.body.pesquisa.trim();
  }

  if (termo === '') {
    return res.redirect('/');
  }

  const equipamentos = await Equipamento.find(
    { $text: { $search: termo } },
    { nome: 1, categoria: 1, quantidade_disponivel: 1 },
    { sort: { nome: 1 }, limit: 6 }
  );

  const contexto = {
    titulo_pagina: 'Resultados para "' + termo + '"',
    equipamentos: formatarListaEquipamentos(equipamentos),
    pesquisa_ativa: true,
    termo_pesquisa: termo
  };

  res.render('index', contexto);
};

exports.povoamento = async function (req, res) {
  const p1 = await Participante.create({
    nome: 'Ana Martins',
    email: 'ana.martins@centro.com',
    telefone: '(32) 99999-1111'
  });
  const p2 = await Participante.create({
    nome: 'Bruno Silva',
    email: 'bruno.silva@centro.com',
    telefone: '(32) 99999-2222'
  });
  const p3 = await Participante.create({
    nome: 'Carla Souza',
    email: 'carla.souza@centro.com',
    telefone: '(32) 99999-3333'
  });

  const es1 = await Espaco.create({
    nome: 'Auditório',
    localizacao: 'Térreo',
    capacidade_pessoas: 120
  });
  const es2 = await Espaco.create({
    nome: 'Laboratório',
    localizacao: '1º Andar',
    capacidade_pessoas: 30
  });
  const es3 = await Espaco.create({
    nome: 'Sala de Reuniões',
    localizacao: '2º Andar',
    capacidade_pessoas: 15
  });

  await Equipamento.create({
    nome: 'Caixa de Som Portátil',
    categoria: 'AUDIO',
    quantidade_disponivel: 0,
    detalhes: {
      potencia: '150W',
      conectividade: 'Bluetooth e P10',
      bateria: '8 horas'
    }
  });
  await Equipamento.create({
    nome: 'Computador Desktop',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 3,
    detalhes: {
      processador: 'Intel Core i5',
      memoria: '16GB RAM',
      armazenamento: 'SSD 512GB'
    }
  });
  await Equipamento.create({
    nome: 'Câmera de Vídeo',
    categoria: 'VIDEO',
    quantidade_disponivel: 4,
    detalhes: {
      resolucao: '4K',
      zoom: '20x óptico',
      saida: 'HDMI'
    }
  });
  const eqMesa = await Equipamento.create({
    nome: 'Mesa de Som',
    categoria: 'AUDIO',
    quantidade_disponivel: 3,
    detalhes: {
      canais: '12 canais',
      efeitos: 'DSP integrado'
    }
  });
  const eqMicrofone = await Equipamento.create({
    nome: 'Microfone sem Fio',
    categoria: 'AUDIO',
    quantidade_disponivel: 2,
    detalhes: {
      frequencia: 'UHF',
      alcance: '50 metros'
    }
  });
  await Equipamento.create({
    nome: 'Monitor',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 6,
    detalhes: {
      tela: '24 polegadas',
      conexao: 'HDMI'
    }
  });
  await Equipamento.create({
    nome: 'Notebook',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 1,
    detalhes: {
      processador: 'AMD Ryzen 7',
      memoria: '16GB RAM',
      tela: '15.6 polegadas'
    }
  });
  const eqProjetor = await Equipamento.create({
    nome: 'Projetor Multimídia',
    categoria: 'VIDEO',
    quantidade_disponivel: 2,
    detalhes: {
      lumens: '3600 ANSI lumens',
      resolucao: 'Full HD',
      entradas: 'HDMI e VGA'
    }
  });
  await Equipamento.create({
    nome: 'Roteador Wi-Fi',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 5,
    detalhes: {
      padrao: 'Wi-Fi 6',
      bandas: 'Dual Band 2.4GHz / 5GHz'
    }
  });
  await Equipamento.create({
    nome: 'Tripé Profissional',
    categoria: 'VIDEO',
    quantidade_disponivel: 0,
    detalhes: {
      altura_maxima: '1,80m',
      material: 'Alumínio'
    }
  });

  await Equipamento.createIndexes();

  await Reserva.create({
    data_uso: new Date(2026, 11, 10, 12, 0, 0),
    periodo: 'MANHA',
    quantidade: 1,
    status: 'PENDENTE',
    equipamento_mongodb_id: String(eqMicrofone._id),
    participante_id: p1.dataValues.id,
    espaco_id: es1.dataValues.id
  });
  await Reserva.create({
    data_uso: new Date(2026, 11, 11, 12, 0, 0),
    periodo: 'TARDE',
    quantidade: 1,
    status: 'CONFIRMADA',
    equipamento_mongodb_id: String(eqMesa._id),
    participante_id: p2.dataValues.id,
    espaco_id: es3.dataValues.id
  });
  await Reserva.create({
    data_uso: new Date(2026, 11, 12, 12, 0, 0),
    periodo: 'NOITE',
    quantidade: 1,
    status: 'CANCELADA',
    equipamento_mongodb_id: String(eqProjetor._id),
    participante_id: p3.dataValues.id,
    espaco_id: es2.dataValues.id
  });

  res.redirect('/');
};
