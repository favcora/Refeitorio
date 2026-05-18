function trocarAba(botao, dia) {
    document.querySelectorAll('.aba').forEach(b => b.classList.remove('ativa'));
    botao.classList.add('ativa');

    document.querySelectorAll('.conteudo-dia').forEach(d => d.style.display = 'none');
    document.getElementById('dia-' + dia).style.display = 'block';
}

