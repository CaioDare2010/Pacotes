const pacoteModel = {
    //Lista de todos os pacotes
    buscarPacotes:async ()=>{
        try {
            const pool=await getConnection();

            let querySQL ="SELECT * FROM Pacotes";

            const result =await pool.request().query(querySQL);
            return result.recordset;

        } catch (error) {
            console.error("Erro ao buscar pacotes:", error);
            throw error;
        }

    },

    //Busca por um pacote especifico 
    buscarPacote: async  (idPacote) => {
        try {
             const pool = await getConnection();

            const querySQL = 'SELECT * FROM pacotes WHERE  = @';

            
            const result = await pool.request()
             .input('idPacote', sql.UniqueIdentifier, idPacote)
             .query(querySQL);

             return result.recordset;
        
        } catch (error) {
            console.error('Erro ao buscar o pacote:', error);
            throw error;
        }
    },

    //Cadastro de pacotes no banco de dados
    cadastrarPacote: async (idPacote, idMorador, descricaoPacote, dataEntrega, dataResgate, descricaoRemetente, status) => {
        try {
            
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Pacotes (idPacote, idMorador, descricaoPacote, dataEntrega, dataResgate, descricaoRemetente, status) VALUES (@idPacote, @idMorador, @descricaoPacote, @dataEntrega, @dataResgate, @descricaoRemetente, @status)';

            await pool.request()
            .input('idPacote', sql.UniqueIdentifier, idPacote)
            .input('idMorador', sql.UniqueIdentifier, idMorador)
            .input('descricaoPacote', sql.VarChar(100), descricaoPacote)
            .input('dataEntrega', sql.DATE, dataEntrega)
            .input('dataResgate', sql.DATE, dataResgate)
            .input('descricaoRemetente', sql.VarChar(100), descricaoRemetente)
            .input('status', sql.Char(8), status)
             .query(querySQL);

        } catch (error) {
            console.error('Erro ao inserir pacote:', error);
            throw error;
        }
    },

    //Mudança de status no banco de dados
    atulizarPacote: async (idPacote, idMorador, descricaoPacote, dataEntrega, dataResgate, descricaoRemetente, status) => {
        try {
            const pool = await getConnection();

            const querySQL = `
                UPDATE Pacotes
                SET idPacote = @idPacote
                    idMorador = @idMorador
                    descricaoPacote = @descricaoPacote
                    dataEntrega = @dataEntrega
                    dataResgate = @dataResgate
                    descricaoRemetente = @descricaoRemetente
                    status = @status
            `
            await pool.request()
            .input('idPacote', sql.UniqueIdentifier, idPacote)
            .input('idMorador', sql.UniqueIdentifier, idMorador)
            .input('descricaoPacote', sql.VarChar(100), descricaoPacote)
            .input('dataEntrega', sql.DATE, dataEntrega)
            .input('dataResgate', sql.DATE, dataResgate)
            .input('descricaoRemetente', sql.VarChar(100), descricaoRemetente)
            .input('status', sql.Char(8), status)
             .query(querySQL);

        } catch (error) {
            console.error('Erro ao atualizar Pacote:', error);
            throw error;
        }
    }
}

module.exports = {pacoteModel};