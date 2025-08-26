const express = require("express");
const app = express();
const port = 8081;

app.get('/operacao/:tipo', (req, res) => {

    try {

        const {numUm, numDois } = req.query;
        const {tipo} = req.params;
        const n1 = parseFloat(numUm);
        const n2 = parseFloat(numDois);
      
        if (numUm == undefined || numDois == undefined || isNaN(numUm) || isNaN(numDois)) {
          return res.send('Erro: os parâmetros devem ser números.');
        }
      
        let resultado;
      
        switch (tipo) {

          case 'soma':
            resultado = n1 + n2;
            break;

          case 'subtracao':
            resultado = n1 - n2;
            break;

          case 'multiplicacao':
            resultado = n1 * n2;
            break;

          case 'divisao':
            if (n2 === 0) {
              return res.send('Erro: divisão por zero não é permitida.');
            }

            resultado = n1 / n2;
            break;
            
          default:
            return res.send('Erro: operação inválida. Use soma, subtracao, multiplicacao ou divisao.');
        }
      
        res.send(`O resultado é: ${resultado}`);

    } catch (error) {

    }
      });

    

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});