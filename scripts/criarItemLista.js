import data from "./data.js";

const inputTask = document.getElementById("input-item");
let c = 0;

export function criarItemLista() {
    const textTask = inputTask.value; // Pega o valor escrito no input
    if (textTask.trim() === "") return alert("Você precisa adicionar um item"); // Remove espaços e verifica se tem algo escrito, se não tiver ele retorna nada

    // Criando elementos
    const li = document.createElement("li"); 
    const container = document.createElement("div");
    const checkBox = document.createElement("input");
    const p = document.createElement("p");
    const dataCompleta = data();

    container.className = "lista-item-container";
    checkBox.type = "checkbox";
    checkBox.id = "checkbox-" + c++;
    p.textContent = textTask;
    dataCompleta.classList.add('texto-data');
    
    checkBox.addEventListener("click", () => {
        if (checkBox.checked) {
            p.style.textDecoration = "line-through";
        } else {
            p.style.textDecoration = "none";
        }
    });


    // Adicionando elementos
    container.append(checkBox, p);
    li.appendChild(container);
    li.appendChild(dataCompleta);

    // Deixando vazio para a próxima tarefa
    inputTask.value = "";

    return li;
}