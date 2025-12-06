const express = require("express");
const router =express.Router();
const {pacoteController}= require("../controllers/pacoteController");

router.get('/pacotes', pacoteController.listarPacotes);

router.post('/pacotes', pacoteController.criaPacote);
 
router.put('/pacotes/:idPacote, status', pacoteController.atualizarPacote);


module.exports={pacoteRoutes: router};