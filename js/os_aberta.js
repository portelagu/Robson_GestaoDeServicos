const mensagens = [

    {
        autor: "Fulano da Silva",
        texto: "Oi, Beltrana! Tudo bem? Vou dar início na solução do seu problema por aqui."
    },

    {
        autor: "Beltrana Reis",
        texto: "Oi! Ok."
    },

    {
        autor: "Fulano da Silva",
        texto: "Me fale melhor sobre seu problema."
    },

    {
        autor: "Beltrana Reis",
        texto: "O meu notebook está reiniciando diversas vezes durante o dia."
    }

];



// =========================
// ELEMENTOS
// =========================

const chatContainer = document.getElementById(
    "os-details-chat-messages"
);

const inputMensagem = document.getElementById(
    "os-details-chat-input"
);

const botaoEnviar = document.getElementById(
    "os-details-send-message-button"
);



// =========================
// RENDER CHAT
// =========================

function renderizarMensagens(){

    chatContainer.innerHTML = "";


    mensagens.forEach(mensagem => {

        chatContainer.innerHTML += `

            <div class="os-details-chat-message">

                <strong>
                    ${mensagem.autor}:
                </strong>

                ${mensagem.texto}

            </div>

        `;

    });


    chatContainer.scrollTop =
        chatContainer.scrollHeight;

}



// =========================
// ENVIAR MENSAGEM
// =========================

function enviarMensagem(){

    const texto = inputMensagem.value.trim();

    if(texto === "") return;


    mensagens.push({

        autor: "Fulano da Silva",
        texto: texto

    });


    renderizarMensagens();

    inputMensagem.value = "";

}



// BOTÃO
botaoEnviar.addEventListener(
    "click",
    enviarMensagem
);



// ENTER
inputMensagem.addEventListener(
    "keypress",
    (event) => {

        if(event.key === "Enter"){

            enviarMensagem();

        }

    }
);




// =========================
// CHECKBOX FINALIZAR
// =========================

const checkboxFinalizar = document.getElementById(
    "os-details-finish-checkbox"
);

checkboxFinalizar.addEventListener(
    "change",
    () => {

        if(checkboxFinalizar.checked){

            Swal.fire({
            title: 'OS Concluída',
            text: 'A OS foi concluída com sucesso.',
            icon: 'success',
            confirmButtonText: 'OK'
        });

        }

    }
);




// =========================
// EDITAR CAMPOS
// =========================

const botoesEditar = document.querySelectorAll(
    ".os-details-edit-button"
);



botoesEditar.forEach(botao => {

    botao.addEventListener("click", async () => {

        const tipo = botao.dataset.type;



        // =========================
        // STATUS
        // =========================

        if(tipo === "status"){

            const { value: novoStatus } = await Swal.fire({

                title: "Alterar Status",

                input: "select",

                inputOptions: {

                    "Em execução": "Em execução",
                    "Aberto": "Aberto",
                    "Finalizado": "Finalizado"

                },

                inputPlaceholder: "Selecione um status",
                
                customClass: {popup: "swal-popup-custom",input: "swal-select-center"},

                showCancelButton: true,

                confirmButtonText: "Salvar",

                cancelButtonText: "Cancelar",

                confirmButtonColor: "#7B0000",

                background: "#fff",

                showClass: {
                    popup: "animate__animated animate__fadeInDown"
                },

                hideClass: {
                    popup: "animate__animated animate__fadeOutUp"
                }, 
    

            });


            if(!novoStatus) return;


            document.getElementById(
                "os-details-status-value"
            ).innerText = novoStatus;


            Swal.fire({

                icon: "success",

                title: "Status atualizado!",

                timer: 1500,

                showConfirmButton: false

            });

        }






        // =========================
        // SLA
        // =========================

        if(tipo === "sla"){

            const { value: resposta } = await Swal.fire({

                title: "SLA de Resposta",

                input: "text",

                inputLabel: "Digite o tempo restante",

                inputPlaceholder: "Ex: 24 horas",

                confirmButtonColor: "#7B0000",

                showCancelButton: true

            });


            if(!resposta) return;



            const { value: resolucao } = await Swal.fire({

                title: "SLA de Resolução",

                input: "text",

                inputLabel: "Digite o tempo restante",

                inputPlaceholder: "Ex: 48 horas",

                confirmButtonColor: "#7B0000",

                showCancelButton: true

            });


            if(!resolucao) return;



            document.getElementById(
                "os-details-sla-value"
            ).innerHTML = `

                <strong>Resposta:</strong>
                ${resposta}

                <br>

                <strong>Resolução do Problema:</strong>
                ${resolucao}

            `;



            Swal.fire({

                icon: "success",

                title: "SLA atualizado!",

                timer: 1500,

                showConfirmButton: false

            });

        }






        // =========================
        // TIPO
        // =========================

        if(tipo === "tipo"){

            const { value: novoTipo } = await Swal.fire({

                title: "Alterar Tipo",

                input: "select",

                inputOptions: {

                    "Problema de Software":
                        "Problema de Software",

                    "Problema de Hardware":
                        "Problema de Hardware",

                    "Rede":
                        "Rede",

                    "Acesso":
                        "Acesso",

                    "Infraestrutura":
                        "Infraestrutura"

                },

                inputPlaceholder:
                    "Selecione um tipo",
                customClass: {popup: "swal-popup-custom",input: "swal-select-center"},

                showCancelButton: true,

                confirmButtonText: "Salvar",

                cancelButtonText: "Cancelar",

                confirmButtonColor: "#7B0000"

            });


            if(!novoTipo) return;


            document.getElementById(
                "os-details-tipo-value"
            ).innerText = novoTipo;



            Swal.fire({

                icon: "success",

                title: "Tipo atualizado!",

                timer: 1500,

                showConfirmButton: false

            });

        }

    });

});




// =========================
// INICIAR
// =========================

renderizarMensagens();