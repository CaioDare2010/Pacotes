const {moradorModel} =require("../models/moradorModel");

const moradorController ={
    
    //Lista de Moradores registrados
    listarMoradores: async (req, res)=>{
        try {
            const moradores= await moradorModel.buscarTodos();
            res.status(200).json(moradores);
        } catch (error) {
            console.error('Erro ao listar moradores:', error);
            res.status(500).json({error: 'Error ao buscar moradores'});
            
        }
    },
    //Criação de moradores
criaMorador: async (req, res)=>{
        try {

           const {idMorador, nomeMorador, numApartamento, blocoApartamento} = req.body;
           
           if (idMorador == undefined || isNaN(idMorador) || nomeMorador == undefined || numApartamento == undefined || blocoApartamento == undefined) {
                return res.status(400).json({erro: 'Campos obrigatorios não preenchidos!'});
           }

           await moradorModel.inserirMorador(idMorador, nomeMorador, numApartamento, blocoApartamento);
           res.status(201).json({message: 'Morador cadastrado com sucesso!'});
            
        } catch (error) {
            console.error('Erro ao cadastrar morador:', error);
            res.status(500).json({erro: 'Erro ao cadatrar morador.'});
        }
    }
}

module.exports={moradorController};