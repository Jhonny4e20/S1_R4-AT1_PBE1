const express = require("express");
const app = express();
const port = 8081;


app.get("/soma/:numUm/:numDois", (req, res) => {

    try {
        const { numUm, numDois } = req.params;

        if (numUm == undefined || numDois == undefined || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send("Erro: parâmetros devem ser números.");
        }

        const resultado = parseFloat(numUm) + parseFloat(numDois);
        res.send(`Resultado da soma: ${resultado}`);

    } catch (error) {

    }
});

app.get("/subtracao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm, numDois } = req.params;

        if (numUm == undefined || numDois == undefined || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send("Erro: parâmetros devem ser números.");
        }

        const resultado = parseFloat(numUm) - parseFloat(numDois);
        res.send(`Resultado da subtração: ${resultado}`);

    } catch (error) {

    }
});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm, numDois } = req.params;

        if (numUm == undefined || numDois == undefined || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send("Erro: parâmetros devem ser números.");
        }

        const resultado = parseFloat(numUm) * parseFloat(numDois);
        res.send(`Resultado da multiplicacao: ${resultado}`);

    } catch (error) {

    }
});

app.get("/divisao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm, numDois } = req.params;

        if (numUm == undefined || numDois == undefined || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send("Erro: parâmetros devem ser números.");
        }

        const resultado = parseFloat(numUm) / parseFloat(numDois);
        res.send(`Resultado da divisao: ${resultado}`);

    } catch (error) {

    }
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
