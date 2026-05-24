const buttons = document.querySelectorAll(".btn-view");
buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Abrir detalhes da OS");
    });
});

const ordensServico = [

    {
        id: "#1703",
        abertura: "19/04/2026",
        tecnico: "Fulano da Silva",
        status: "Em execução",
        prioridade: "Alta",
        sla: "Ok"
    },

    {
        id: "#1702",
        abertura: "19/04/2026",
        tecnico: "Ciclano Moreira",
        status: "Em execução",
        prioridade: "Alta",
        sla: "Ok"
    },

    {
        id: "#1701",
        abertura: "18/04/2026",
        tecnico: "Beltrano Jesus",
        status: "Em execução",
        prioridade: "Média",
        sla: "Em atraso"
    },

    {
        id: "#1700",
        abertura: "17/04/2026",
        tecnico: "Fulano da Silva",
        status: "Aberto",
        prioridade: "Alta",
        sla: "Em atraso"
    },

    {
        id: "#1699",
        abertura: "15/04/2026",
        tecnico: "Tarciano Rocha",
        status: "Em execução",
        prioridade: "Alta",
        sla: "Próximo ao prazo"
    },

    {
        id: "#1698",
        abertura: "15/04/2026",
        tecnico: "Beltrano Jesus",
        status: "Finalizado",
        prioridade: "Baixa",
        sla: "Ok"
    },

    {
        id: "#1697",
        abertura: "14/04/2026",
        tecnico: "Ciclano Moreira",
        status: "Em execução",
        prioridade: "Alta",
        sla: "Em atraso"
    },

    {
        id: "#1696",
        abertura: "13/04/2026",
        tecnico: "Fulano da Silva",
        status: "Finalizado",
        prioridade: "Média",
        sla: "Ok"
    },

      {
        id: "#1695",
        abertura: "13/04/2026",
        tecnico: "Ciclano Moreira",
        status: "Em execução",
        prioridade: "Alta",
        sla: "Próximo ao prazo"
    },

      {
        id: "#1694",
        abertura: "12/04/2026",
        tecnico: "Fulano da Silva",
        status: "Em execução",
        prioridade: "Média",
        sla: "Ok"
    }

];



// =========================
// PAGINAÇÃO
// =========================

let paginaAtual = 1;

const itensPorPagina = 7;



// =========================
// ELEMENTOS HTML
// =========================

const tableBody = document.getElementById("table-body");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("search-input");
const filterTecnico = document.getElementById("filter-tecnico");
const filterStatus = document.getElementById("filter-status");
const filterPrioridade = document.getElementById("filter-prioridade");
const filterSLA = document.getElementById("filter-sla");

function carregarTabela(lista) {
    tableBody.innerHTML = "";

    const inicio = (paginaAtual - 1) * itensPorPagina;
    const fim = inicio + itensPorPagina;
    const itensPagina = lista.slice(inicio, fim);

    itensPagina.forEach(os => {
        tableBody.innerHTML += `
            <tr>
                <td>${os.id}</td>
                <td>${os.abertura}</td>
                <td>${os.tecnico}</td>
                <td>
                    <span class="badge ${corStatus(os.status)}">
                        ${os.status}
                    </span>
                </td>
                <td>
                    <span class="badge ${corPrioridade(os.prioridade)}">
                        ${os.prioridade}
                    </span>
                </td>
                <td>
                    <span class="badge ${corSLA(os.sla)}">
                        ${os.sla}
                    </span>
                </td>
                <td>
                    <button
                        class="btn-view"
                        onclick="visualizarOS('${os.id}')"
                    > <a href="os_aberta.html" class="btn-view view_details_button"> 
                        <span class="material-symbols-outlined">
                            visibility
                        </span>
                        Visualizar Detalhes
                        </a>
                    </button>
                </td>
            </tr>
        `;
    });


    atualizarPaginacao(lista);

}







// =========================
// CORES STATUS
// =========================

function corStatus(status){

    switch(status){

        case "Em execução":
            return "blue";

        case "Aberto":
            return "yellow";

        case "Finalizado":
            return "green";

        default:
            return "gray";
    }

}



// =========================
// CORES PRIORIDADE
// =========================

function corPrioridade(prioridade){

    switch(prioridade){

        case "Alta":
            return "red";

        case "Média":
            return "yellow";

        case "Baixa":
            return "green";

        default:
            return "gray";
    }

}



// =========================
// CORES SLA
// =========================

function corSLA(sla){

    switch(sla){

        case "Ok":
            return "green";

        case "Em atraso":
            return "red";

        case "Próximo ao prazo":
            return "yellow";

        default:
            return "gray";
    }

}



// =========================
// FILTROS
// =========================

function aplicarFiltros(){

    const busca = searchInput.value.toLowerCase();

    const tecnico = filterTecnico.value;

    const status = filterStatus.value;

    const prioridade = filterPrioridade.value;

    const sla = filterSLA.value;


    const listaFiltrada = ordensServico.filter(os => {

        const correspondeBusca =

            os.id.toLowerCase().includes(busca) ||

            os.tecnico.toLowerCase().includes(busca) ||

            os.status.toLowerCase().includes(busca) ||

            os.prioridade.toLowerCase().includes(busca);


        const correspondeTecnico =

            tecnico === "Todos" ||
            os.tecnico === tecnico;


        const correspondeStatus =

            status === "Todos" ||
            os.status === status;


        const correspondePrioridade =

            prioridade === "Todos" ||
            os.prioridade === prioridade;


        const correspondeSLA =

            sla === "Todos" ||
            os.sla === sla;


        return (

            correspondeBusca &&
            correspondeTecnico &&
            correspondeStatus &&
            correspondePrioridade &&
            correspondeSLA

        );

    });


    // AJUSTA PAGINAÇÃO
    if(
        paginaAtual >
        Math.ceil(listaFiltrada.length / itensPorPagina)
    ){

        paginaAtual = 1;

    }


    carregarTabela(listaFiltrada);

}



// =========================
// PAGINAÇÃO
// =========================

function atualizarPaginacao(lista){

    pagination.innerHTML = "";


    const totalPaginas = Math.ceil(
        lista.length / itensPorPagina
    );


    // BOTÃO ANTERIOR
    pagination.innerHTML += `

        <button onclick="paginaAnterior()">

            <span class="material-symbols-outlined">
                chevron_left
            </span>

        </button>

    `;


    // BOTÕES DAS PÁGINAS
    for(let i = 1; i <= totalPaginas; i++){

        pagination.innerHTML += `

            <button
                class="${i === paginaAtual ? "active" : ""}"
                onclick="irParaPagina(${i})"
            >

                ${i}

            </button>

        `;
    }


    // BOTÃO PRÓXIMO
    pagination.innerHTML += `

        <button onclick="proximaPagina(${totalPaginas})">

            <span class="material-symbols-outlined">
                chevron_right
            </span>

        </button>

    `;

}



// =========================
// TROCAR PÁGINA
// =========================

function irParaPagina(numero){

    paginaAtual = numero;

    aplicarFiltros();

}



// =========================
// PRÓXIMA PÁGINA
// =========================

function proximaPagina(totalPaginas){

    if(paginaAtual < totalPaginas){

        paginaAtual++;

        aplicarFiltros();

    }

}



// =========================
// PÁGINA ANTERIOR
// =========================

function paginaAnterior(){

    if(paginaAtual > 1){

        paginaAtual--;

        aplicarFiltros();

    }

}



// =========================
// EVENTOS
// =========================

searchInput.addEventListener(
    "keyup",
    aplicarFiltros
);

filterTecnico.addEventListener(
    "change",
    aplicarFiltros
);

filterStatus.addEventListener(
    "change",
    aplicarFiltros
);

filterPrioridade.addEventListener(
    "change",
    aplicarFiltros
);

filterSLA.addEventListener(
    "change",
    aplicarFiltros
);



// =========================
// INICIALIZAR
// =========================

carregarTabela(ordensServico);


// =========================
// MODAL
// =========================

const modalOverlay = document.getElementById(
    "os-modal-overlay"
);

const modalCloseButton = document.getElementById(
    "os-modal-close-button"
);



// TODOS OS BOTÕES VISUALIZAR
document.addEventListener("click", (event) => {

    if(event.target.closest(".btn-view")){

        modalOverlay.classList.add("active");

    }

});



// FECHAR
modalCloseButton.addEventListener("click", () => {

    modalOverlay.classList.remove("active");

});



// FECHAR AO CLICAR FORA
modalOverlay.addEventListener("click", (event) => {

    if(event.target === modalOverlay){

        modalOverlay.classList.remove("active");

    }

});