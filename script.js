import { criarItemLista } from "./scripts/criarItemLista.js";
import verificarLista from "./scripts/verificarLista.js";

const lista = document.getElementById("lista-de-compras");
const btn = document.getElementById("adicionar-item");

btn.addEventListener("click", (event) =>{
    event.preventDefault(); // Não deixa a página atualizar e perder os dados
    const li = criarItemLista();
    lista.appendChild(li);
    verificarLista(lista);
}) 

verificarLista(lista);