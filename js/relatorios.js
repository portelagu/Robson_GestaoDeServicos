// ========================================
// DADOS DA TABELA
// ========================================

const chamados = [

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
        tecnico: "Tarciano Rocha",
        status: "Aberto",
        prioridade: "Baixa",
        sla: "Ok"
    },

    {
        id: "#1699",
        abertura: "16/04/2026",
        tecnico: "Fulano da Silva",
        status: "Finalizado",
        prioridade: "Alta",
        sla: "Ok"
    },

    {
        id: "#1698",
        abertura: "15/04/2026",
        tecnico: "Beltrano Jesus",
        status: "Em execução",
        prioridade: "Média",
        sla: "Em atraso"
    },

    {
        id: "#1697",
        abertura: "14/04/2026",
        tecnico: "Ciclano Moreira",
        status: "Aberto",
        prioridade: "Baixa",
        sla: "Ok"
    },

    {
        id: "#1696",
        abertura: "13/04/2026",
        tecnico: "Tarciano Rocha",
        status: "Finalizado",
        prioridade: "Alta",
        sla: "Ok"
    },

    {
        id: "#1695",
        abertura: "12/04/2026",
        tecnico: "Fulano da Silva",
        status: "Em execução",
        prioridade: "Alta",
        sla: "Ok"
    },

    {
        id: "#1694",
        abertura: "11/04/2026",
        tecnico: "Beltrano Jesus",
        status: "Aberto",
        prioridade: "Média",
        sla: "Em atraso"
    }

];




// ========================================
// ARRAY FILTRADO
// ========================================

let chamadosFiltrados = [...chamados];




// ========================================
// CONFIG PAGINAÇÃO
// ========================================

const itensPorPagina = 7;

let paginaAtual = 1;




// ========================================
// ELEMENTOS
// ========================================

const tableBody = document.getElementById(
    "reports-table-body"
);

const pagination = document.getElementById(
    "reports-pagination"
);




// ========================================
// GERAR BADGES
// ========================================

function gerarBadge(texto){

    let classe = "";



    // STATUS
    if(texto === "Em execução"){

        classe = "blue";

    }

    else if(texto === "Aberto"){

        classe = "yellow";

    }

    else if(texto === "Finalizado"){

        classe = "green";

    }



    // PRIORIDADE
    if(texto === "Alta"){

        classe = "red";

    }

    else if(texto === "Média"){

        classe = "yellow";

    }

    else if(texto === "Baixa"){

        classe = "green";

    }



    // SLA
    if(texto === "Ok"){

        classe = "green";

    }

    else if(texto === "Em atraso"){

        classe = "red";

    }



    return `

        <span class="badge ${classe}">
            ${texto}
        </span>

    `;

}




// ========================================
// RENDERIZAR TABELA
// ========================================

function renderizarTabela(){

    tableBody.innerHTML = "";



    const inicio =
        (paginaAtual - 1) * itensPorPagina;

    const fim =
        inicio + itensPorPagina;



    const chamadosPagina =
        chamadosFiltrados.slice(inicio, fim);




    chamadosPagina.forEach(chamado => {

        tableBody.innerHTML += `

            <tr>

                <td>${chamado.id}</td>

                <td>${chamado.abertura}</td>

                <td>${chamado.tecnico}</td>

                <td>
                    ${gerarBadge(chamado.status)}
                </td>

                <td>
                    ${gerarBadge(chamado.prioridade)}
                </td>

                <td>
                    ${gerarBadge(chamado.sla)}
                </td>

            </tr>

        `;

    });

}




// ========================================
// RENDERIZAR PAGINAÇÃO
// ========================================

function renderizarPaginacao(){

    const totalPaginas = Math.ceil(
        chamadosFiltrados.length / itensPorPagina
    );



    document.querySelectorAll(
        ".page-number"
    ).forEach(botao => {

        botao.remove();

    });




    const nextButton = document.getElementById(
        "next-page"
    );



    for(let i = 1; i <= totalPaginas; i++){

        const botao =
            document.createElement("button");



        botao.innerText = i;

        botao.classList.add(
            "page-number"
        );



        if(i === paginaAtual){

            botao.classList.add(
                "active"
            );

        }



        botao.addEventListener(
            "click",
            () => {

                paginaAtual = i;

                renderizarTabela();

                renderizarPaginacao();

            }
        );



        pagination.insertBefore(
            botao,
            nextButton
        );

    }

}




// ========================================
// FILTROS
// ========================================

const filtroPrioridade = document.getElementById(
    "report-filter-priority"
);

const filtroStatus = document.getElementById(
    "report-filter-status"
);

const filtroTecnico = document.getElementById(
    "report-filter-technician"
);

const filtroSla = document.getElementById(
    "report-filter-sla"
);




function aplicarFiltros(){

    const prioridade =
        filtroPrioridade.value;

    const status =
        filtroStatus.value;

    const tecnico =
        filtroTecnico.value;

    const sla =
        filtroSla.value;



    chamadosFiltrados = chamados.filter(chamado => {

        const prioridadeOk =
            prioridade.includes("Todos")
            || chamado.prioridade === prioridade;

        const statusOk =
            status.includes("Todos")
            || chamado.status === status;

        const tecnicoOk =
            tecnico.includes("Todos")
            || chamado.tecnico === tecnico;

        const slaOk =
            sla.includes("Todos")
            || chamado.sla === sla;



        return (
            prioridadeOk
            && statusOk
            && tecnicoOk
            && slaOk
        );

    });



    paginaAtual = 1;

    renderizarTabela();

    renderizarPaginacao();

}




// EVENTOS DOS FILTROS

filtroPrioridade.addEventListener(
    "change",
    aplicarFiltros
);

filtroStatus.addEventListener(
    "change",
    aplicarFiltros
);

filtroTecnico.addEventListener(
    "change",
    aplicarFiltros
);

filtroSla.addEventListener(
    "change",
    aplicarFiltros
);




// ========================================
// BOTÃO ANTERIOR
// ========================================

document.getElementById(
    "prev-page"
).addEventListener(
    "click",
    () => {

        if(paginaAtual > 1){

            paginaAtual--;

            renderizarTabela();

            renderizarPaginacao();

        }

    }
);




// ========================================
// BOTÃO PRÓXIMO
// ========================================

document.getElementById(
    "next-page"
).addEventListener(
    "click",
    () => {

        const totalPaginas = Math.ceil(
            chamadosFiltrados.length / itensPorPagina
        );



        if(paginaAtual < totalPaginas){

            paginaAtual++;

            renderizarTabela();

            renderizarPaginacao();

        }

    }
);




// ========================================
// EXPORTAR EXCEL
// ========================================

document.querySelector(".green-btn")
.addEventListener("click", () => {

    Swal.fire({

        title: "Exportando Excel",

        text: "O relatório Excel será baixado.",

        icon: "success",

        confirmButtonText: "OK",

        confirmButtonColor: "#1f8f3c"

    });

});




// ========================================
// EXPORTAR PDF
// ========================================

document.querySelector(".red-btn")
.addEventListener("click", () => {

    Swal.fire({

        title: "Exportando PDF",

        text: "O relatório PDF será baixado.",

        icon: "success",

        confirmButtonText: "OK",

        confirmButtonColor: "#9f1f1f"

    });

});




// ========================================
// CHART 1
// ========================================

new Chart(

    document.getElementById("technicianChart"),

    {

        type: "bar",

        data: {

            labels: [
                "Fulano",
                "Ciclano",
                "Beltrano",
                "Tarciano"
            ],

            datasets: [{

                label: "Chamados",

                data: [28, 14, 31, 23],

                backgroundColor: [
                    "#e07a7a",
                    "#4169b8",
                    "#dfaa73",
                    "#8ac183"
                ]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: false
                }

            }

        }

    }

);




// ========================================
// CHART 2
// ========================================

new Chart(

    document.getElementById("evolutionChart"),

    {

        type: "line",

        data: {

            labels: [
                "01/04 - 08/04",
                "09/04 - 16/04",
                "17/04 - 24/04",
                "25/04 - 30/04"
            ],

            datasets: [{

                label: "Chamados",

                data: [22, 15, 29, 31],

                borderColor: "#e46fff",

                backgroundColor: "#e46fff",

                tension: 0,

                fill: false

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: false
                }

            }

        }

    }

);




// ========================================
// INICIAR
// ========================================

renderizarTabela();

renderizarPaginacao();

// ========================================
// BOTÕES EXPORTAR
// ========================================

const botaoExportarExcel = document.querySelector(
    ".green-btn"
);

const botaoExportarPDF = document.querySelector(
    ".red-btn"
);




// EXCEL
botaoExportarExcel.addEventListener(
    "click",
    () => {

        Swal.fire({

            title: "Exportando Excel",

            text: "O relatório em Excel será baixado em instantes.",

            icon: "success",

            confirmButtonText: "OK",

            confirmButtonColor: "#1f8f3c",

            background: "#fff",

            showClass: {
                popup: "animate__animated animate__fadeInDown"
            },

            hideClass: {
                popup: "animate__animated animate__fadeOutUp"
            }

        });

    }
);




// PDF
botaoExportarPDF.addEventListener(
    "click",
    () => {

        Swal.fire({

            title: "Exportando PDF",

            text: "O relatório em PDF será baixado em instantes.",

            icon: "success",

            confirmButtonText: "OK",

            confirmButtonColor: "#9f1f1f",

            background: "#fff",

            showClass: {
                popup: "animate__animated animate__fadeInDown"
            },

            hideClass: {
                popup: "animate__animated animate__fadeOutUp"
            }

        });

    }
);