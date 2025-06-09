function atualizarDataHora() {
    const agora = new Date();

    const dia = agora.getDate().toString().padStart(2, '0');
    const mes = (agora.getMonth() + 1).toString().padStart(2, '0');
    const ano = agora.getFullYear();

    const horas = agora.getHours().toString().padStart(2, '0');
    const minutos = agora.getMinutes().toString().padStart(2, '0');
    const segundos = agora.getSeconds().toString().padStart(2, '0');

    const dataHoraFormatada = `${dia}/${mes}/${ano} - ${horas}:${minutos}:${segundos}`;

    const elementoHora = document.querySelector(".time");
    if (elementoHora) {
        elementoHora.textContent = dataHoraFormatada;
    }
}

// Atualiza imediatamente ao carregar
atualizarDataHora();

// Atualiza a cada segundo
setInterval(atualizarDataHora, 1000);


