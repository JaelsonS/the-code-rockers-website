// JS simples para o trabalho: validar só os campos obrigatorios do formulario

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const successAlert = document.getElementById('successAlert');

    // Se nao estiver na pagina de contactos, nao faz nada
    if (!form) {
        return;
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        // Limpa estilos de erro antes de validar outra vez
        const requiredFields = form.querySelectorAll('[required]');
        let formOk = true;

        requiredFields.forEach(function (field) {
            field.classList.remove('is-invalid');

            if (field.value.trim() === '') {
                field.classList.add('is-invalid');
                formOk = false;
            }
        });

        if (!formOk) {
            return;
        }

        // Se chegou aqui, os campos obrigatorios estao preenchidos
        if (successAlert) {
            successAlert.style.display = 'block';
        }

        form.reset();
    });
});
