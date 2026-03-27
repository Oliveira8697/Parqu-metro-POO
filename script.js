class Parquimetro {
    constructor() {
        this.tabela = [
            { valor: 1.00, tempo: 30 },
            { valor: 1.75, tempo: 60 },
            { valor: 3.00, tempo: 120 }
        ];
    }

    calcular() {
        const valor = parseFloat(document.getElementById("valor").value);
        const resultado = document.getElementById("resultado");

        if (isNaN(valor) || valor < 1.00) {
            resultado.innerHTML = "Valor insuficiente (mínimo R$1,00)";
            return;
        }

        let tempo = 0;
        let troco = 0;

        if (valor >= 3.00) {
            tempo = 120;
            troco = valor - 3.00;
        } else if (valor >= 1.75) {
            tempo = 60;
            troco = valor - 1.75;
        } else if (valor >= 1.00) {
            tempo = 30;
            troco = valor - 1.00;
        }

        resultado.innerHTML = `
            Tempo: ${tempo} minutos <br>
            Troco: R$ ${troco.toFixed(2)}
        `;
    }
}

// Instância global
const parquimetro = new Parquimetro();