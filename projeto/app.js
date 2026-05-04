const express = require('express');
const { processarReserva } = require('./service');

const app = express();
app.use(express.json()); // Permite que o Express entenda JSON

app.post('/reservar', (req, res, next) => {
    try {
        const resultado = processarReserva(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        // Envia o erro para o Handler Global
        next(error);
    }
});

// --- HANDLER GLOBAL DE ERROS ---
app.use((err, req, res, next) => {
    // Se for uma das nossas exceções, usamos o status dela, senão 500
    const status = err.statusCode || 500;
    
    // Resposta amigável: esconde detalhes técnicos (stack trace) do usuário
    res.status(status).json({
        tipo: err.name,
        mensagem: err.message
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});