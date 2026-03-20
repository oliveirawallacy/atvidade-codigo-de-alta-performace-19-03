// Captura os elementos principais
const itensVitrine = document.querySelectorAll('.produto');
const labelTotal = document.getElementById('valor-total');
const botaoWhats = document.getElementById('btn-enviar');

// Adiciona eventos em cada item da vitrine
itensVitrine.forEach(item => {
    const btnMais = item.querySelector('.btn-mais');
    const btnMenos = item.querySelector('.btn-menos');
    const contador = item.querySelector('.qtd');

    btnMais.addEventListener('click', () => {
        let valorAtual = parseInt(contador.textContent);
        contador.textContent = valorAtual + 1;
        recalcularTotal();
    });

    btnMenos.addEventListener('click', () => {
        let valorAtual = parseInt(contador.textContent);
        if (valorAtual > 0) {
            contador.textContent = valorAtual - 1;
            recalcularTotal();
        }
    });
});

function recalcularTotal() {
    let soma = 0;

    itensVitrine.forEach(item => {
        const quantidade = parseInt(item.querySelector('.qtd').textContent);
        const precoUnitario = parseFloat(item.getAttribute('data-preco'));
        soma += quantidade * precoUnitario;
    });

    labelTotal.textContent = soma.toFixed(2).replace('.', ',');
}

// Lógica do WhatsApp
botaoWhats.addEventListener('click', () => {
    let pedidoTexto = "🌿 *Novo Pedido - Vila das Suculentas* 🌿\n\n";
    let temItens = false;

    itensVitrine.forEach(item => {
        const qtd = parseInt(item.querySelector('.qtd').textContent);
        const nome = item.querySelector('h3').textContent;

        if (qtd > 0) {
            pedidoTexto += `• ${qtd}x ${nome}\n`;
            temItens = true;
        }
    });

    pedidoTexto += `\n*Valor Total: R$ ${labelTotal.textContent}*`;

    if (temItens) {
        const meuNumero = "5581999890175"; 
        const linkFinal = `https://wa.me/${meuNumero}?text=${encodeURIComponent(pedidoTexto)}`;
        window.open(linkFinal, '_blank');
    } else {
        alert("Seu carrinho está vazio! Escolha uma verdinha primeiro.");
    }
});