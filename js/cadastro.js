
const form = document.querySelector('.signup-form');
const passwordInput = document.getElementById('password1');
const passwordInput2 = document.getElementById('password2');

/* Validação de CNPJ */
const cnpjInput = document.getElementById('cnpj_input');
cnpjInput.addEventListener('input', function(e) {
    let value = e.target.value;
    value = value.replace(/\D/g, '');
    value = value.replace(/^(\d{2})(\d)/, '$1.$2');
    value = value.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    value = value.replace(/\.(\d{3})(\d)/, '.$1/$2');
    value = value.replace(/(\d{4})(\d)/, '$1-$2');
    e.target.value = value;
});

/* Validação de nome completo */
const nameInput = document.getElementById('name_input');
nameInput.addEventListener('input', function(e) {
    let value = e.target.value;
    value = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
    e.target.value = value;
});


form.addEventListener('submit', function(event) {
    event.preventDefault();
    if (
        passwordInput.value.length < 8 ||
        passwordInput2.value.length < 8
    ) {
        Swal.fire({
            title: 'Senha inválida',
            text: 'A senha deve ter no mínimo 8 caracteres',
            icon: 'error',
            confirmButtonText: 'OK'
        });
    } else if (
        passwordInput.value !== passwordInput2.value
    ) {
        Swal.fire({
            title: 'Erro',
            text: 'As senhas devem ser iguais',
            icon: 'warning',
            confirmButtonText: 'Entendi'
        });
    } else {
        Swal.fire({
            title: 'Cadastro realizado!',
            text: 'Sua conta foi criada com sucesso',
            icon: 'success',
            confirmButtonText: 'Continuar'
        }).then(() => {window.location.href = './home.html';});
    }
});