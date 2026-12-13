var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js');

/* GET Gerenciamento de reservas. */
router.get('/gerenciar', controllerReserva.gerencia);

/* GET Formulario de criacao de reserva. */
router.get('/criar/:id', controllerReserva.cria_get);

/* POST Criacao de reserva. */
router.post('/criar/:id', controllerReserva.cria_post);

/* GET Alteracao de status da reserva. */
router.get('/pendente/:id', controllerReserva.marcar_pendente);
router.get('/confirmar/:id', controllerReserva.confirmar);
router.get('/cancelar/:id', controllerReserva.cancelar);

module.exports = router;
