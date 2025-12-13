const express = require("express");
const router =express.Router();
const {moradorController}= require("../controllers/moradorController");

router.get('/moradores', moradorController.listarMoradores);

router.post('/moradores', moradorController.criaMorador);
 

module.exports={pacoteRoutes: router};