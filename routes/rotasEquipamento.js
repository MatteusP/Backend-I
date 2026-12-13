var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js');

/* GET Dashboard de equipamentos. */
router.get('/dashboard', controllerEquipamento.dashboard);

/* GET Detalhes do equipamento. */
router.get('/detalhes/:id', controllerEquipamento.detalhes);

/* GET Alterar quantidade disponivel. */
router.get('/quantidade/:id', controllerEquipamento.altera_quantidade_get);

/* POST Alterar quantidade disponivel. */
router.post('/quantidade/:id', controllerEquipamento.altera_quantidade_post);

module.exports = router;
