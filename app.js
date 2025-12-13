const express =require("express");
const app = express();
const {moradorRoutes}= require("./src/routes/moradorRoutes");
const {pacoteRoutes} = require("./src/routes/pacoteRoutes")


const PORT =8081;
app.use(express.json());

// Rotas da aplicação
app.use('/', moradorRoutes);
app.use('/', pacoteRoutes);

app.listen(PORT,()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});