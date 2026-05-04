const { IdadeInsuficienteException, AssentoOcupadoException } = require('./exceptions');

// Simulação de banco de dados
const DB = {
    filme: { titulo: "Batman", censura: 16 },
    assentosOcupados: [5, 12, 22]
};

function processarReserva(dados) {
    //DTO / Validação Sintática 
    const { idFilme, assento, idade } = dados;

    if (!idFilme || !assento || !idade) {
        throw new Error("Campos obrigatórios ausentes (idFilme, assento, idade).");
    }

    //Validação Semântica 
    if (typeof idade !== 'number' || idade <= 0) {
        throw new Error("A idade deve ser um número válido.");
    }

    //Exceções Personalizadas
    if (idade < DB.filme.censura) {
        throw new IdadeInsuficienteException("Você não tem a idade mínima para este filme.");
    }

    if (DB.assentosOcupados.includes(assento)) {
        throw new AssentoOcupadoException("Este assento já está reservado por outra pessoa.");
    }

    return { mensagem: "Reserva realizada com sucesso!", assento };
}

module.exports = { processarReserva };