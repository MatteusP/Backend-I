var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex.js');

/* GET tela principal. */
router.get('/', controllerIndex.get_tela_principal);

/* POST pesquisa na tela principal. */
router.post('/', controllerIndex.post_tela_principal);

/* GET povoamento inicial dos bancos. */
router.get('/povoamento', controllerIndex.povoamento);

module.exports = router;
