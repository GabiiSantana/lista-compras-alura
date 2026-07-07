const msgListaVazia = document.querySelector(".lista-vazia");
    
function verificarLista(lista) {
    const itensLista = lista.querySelectorAll('li');
    if (itensLista.length === 0) {
        msgListaVazia.style.display = "block";
    } else {
        msgListaVazia.style.display = "none";
    }
}

export default verificarLista;