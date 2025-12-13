const moradorModel = {
    //Lista de todos os moradores
    buscarMoradores:async ()=>{
        try {
            const pool=await getConnection();

            let querySQL ="SELECT * FROM Moradores";

            const result =await pool.request().query(querySQL);
            return result.recordset;

        } catch (error) {
            console.error("Erro ao buscar moradores:", error);
            throw error;
        }

    },

    //Busca por um pacote especifico 
    buscarMoradores: async  (idMorador) => {
        try {
             const pool = await getConnection();

            const querySQL = 'SELECT * FROM moradores WHERE  = @';

            
            const result = await pool.request()
             .input('idPacote', sql.UniqueIdentifier, idMorador)
             .query(querySQL);

             return result.recordset;
        
        } catch (error) {
            console.error('Erro ao buscar o pacote:', error);
            throw error;
        }
    },

    //Cadastro de moradores no banco de dados
    cadastrarMorador: async (idMorador, nomeMorador, numApartamento, blocoApartamento) => {
        try {
            
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Moradores (idMorador, nomeMorador, numApartamento, blocoApartamento) VALUES (@idMorador, @nomeMorador, @numApartamento, @blocoApartamento)';

            await pool.request()
            .input('idMorador', sql.UniqueIdentifier, idMorador)
            .input('nomeMorador', sql.VarChar(100), nomeMorador)
            .input('numApartamento', sql.VarChar(5), numApartamento)
            .input('blocoApartamento', sql.VarChar(5), blocoApartamento)
             .query(querySQL);

        } catch (error) {
            console.error('Erro ao inserir morador:', error);
            throw error;
        }
    },
}

module.exports = {moradorModel};