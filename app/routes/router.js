const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('pages/index', {
        retorno: null,
        valores: {
            salario: '',
        },
    });
});

router.post('/salario', (req, res) => {
    const salario = parseFloat(req.body.salario);
    let percentual = 0;
    let aumento = 0;
    let novoSalario = 0;

    if (isNaN(salario) || salario < 0) {
        return res.render('pages/index', {
            retorno: { error: 'Por favor, insira um salário válido.' },
            valores: { salario: req.body.salario }, 
        });
    }

    if (salario <= 1400) {
        percentual = 0.15;
    } else if (salario <= 4500) {
        percentual = 0.1;
    } else if (salario <= 10000) {
        percentual = 0.075;
    } else {
        percentual = 0.05;
    }

    aumento = salario * percentual;
    novoSalario = salario + aumento;

    const objetoJson = {
        salario: salario.toFixed(2),
        percentual: (percentual * 100).toFixed(1),
        aumento: aumento.toFixed(2),
        novoSalario: novoSalario.toFixed(2),
    };

    res.render('pages/index', {
        retorno: objetoJson,
        valores: {
            salario: salario,
        },
    });
});

module.exports = router;
