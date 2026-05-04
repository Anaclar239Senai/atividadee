class IdadeInsuficienteException extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = "IdadeInsuficienteException";
        this.statusCode = 403; // Proibido
    }
}

class AssentoOcupadoException extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = "AssentoOcupadoException";
        this.statusCode = 409; // Conflito
    }
}

module.exports = { IdadeInsuficienteException, AssentoOcupadoException };