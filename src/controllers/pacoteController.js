const {pacoteModel} =require("../models/pacoteModel");

const pacoteController ={
    
    //Lista de Pacotes registrados
    listarPacotes: async (req, res)=>{
        try {
            const pacotes= await pacoteModel.buscarTodos();
            res.status(200).json(pacotes);
        } catch (error) {
            console.error('Erro ao listar pacotes:', error);
            res.status(500).json({error: 'Error ao buscar pacotes'});
            
        }
    },
    //Criação de pacotes
criaPacote: async (req, res)=>{
        try {

           const {idPacote, idMorador, descricaoPacote, dataEntrega, descricaoRemetente, status} = req.body;
           
           if (idPacote == undefined || isNaN(idPacote) || idMorador == undefined || isNaN(idMorador) || descricaoPacote == undefined || dataEntrega == undefined || isNaN(dataEntrega) || descricaoRemetente == undefined || status == undefined) {
                return res.status(400).json({erro: 'Campos obrigatorios não preenchidos!'});
           }

           await pacoteModel.inserirPacote(idPacote, idMorador, descricaoPacote, dataEntrega, descricaoRemetente, status);
           res.status(201).json({message: 'Pacote cadastrado com sucesso!'});
            
        } catch (error) {
            console.error('Erro ao cadastrar pacote:', error);
            res.status(500).json({erro: 'Erro ao cadatrar pacote.'});
        }
    }, 
    //Mudança de status do pacote
    atualizarPacote: async (req, res) => {
        try {
            
            const { idPacote } = req.params;
            const { status } = req.body;

            const pacote = await pacoteModel.buscarPacote(idPacote);

            if (!pacote || pacote.length !==1) {
                return res.status(404).json({erro: 'Pacote não encontrado'});
            }

            const pacoteAtual = pacote[0];

            const statusAtualizado = status ?? pacoteAtual.status
            
            await pacoteModel.atualizarPacote(idPacote, statusAtualizado);

            res.status(200).json({message:"Pacote atualizado com Sucesso!"})


        } catch (error) {
            console.error('Erro ao atualizar Pacote', error);
            res.status(500).json({error:'Erro interno no servidor ao atualizar o Pacote!'});
            
        }

    }

}

module.exports={pacoteController};