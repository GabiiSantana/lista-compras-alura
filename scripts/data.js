function data() {
    const diaSemana = new Date().toLocaleDateString("pt-BR", {weekday: "long"});
    const dataHoje = new Date().toLocaleDateString("pt-BR");
    const horario = new Date().toLocaleTimeString("pt-BR", {hour: "2-digit", minute:"2-digit"});
    const data = document.createElement("p");

    data.textContent = `${diaSemana} (${dataHoje}) às ${horario}`;
    return data;
}

export default data;