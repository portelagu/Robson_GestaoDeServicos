/* * Validação de senha no formulário de login */

const form = document.querySelector('.signin-form');
const passwordInput = document.getElementById('password');

form.addEventListener('submit', function(event) {

    event.preventDefault();

    if (
        passwordInput.value.length < 8
    ) {

        Swal.fire({
            title: 'Senha inválida',
            text: 'Senha informada errada.',
            icon: 'error',
            confirmButtonText: 'OK'
        });

    } else {

        Swal.fire({
            title: 'Login realizado!',
            text: 'Você foi logado com sucesso',
            icon: 'success',
            confirmButtonText: 'Continuar'
        }).then(() => {

    window.location.href = './home.html';

    });;

    }

})