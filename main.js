// Seleciona o formulário
const form = document.getElementById('form-contato');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // impede envio automático

    // Captura os valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();

    // Expressão regular para e-mail
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Expressão regular para telefone (opcional)
    const regexTelefone = /^\([0-9]{2}\)\s?9[0-9]{4}-[0-9]{4}$/;

    // Validação do nome
    if(nome === '') {
        alert('Por favor, preencha seu nome.');
        return;
    }

    // Validação do e-mail
    if(email === '' || !regexEmail.test(email)) {
        alert('Por favor, insira um e-mail válido.');
        return;
    }

    // Validação do telefone (se preenchido)
    if(telefone !== '' && !regexTelefone.test(telefone)) {
        alert('Telefone inválido. Use o formato (DD) 9XXXX-XXXX.');
        return;
    }

    // Se passou em todas validações
    alert('Formulário enviado com sucesso!');

    // Aqui você pode adicionar envio via fetch/AJAX se desejar
});