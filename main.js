document.getElementById('meuFormulario').addEventListener('submit', function(event) {
            event.preventDefault(); // Previne o envio padrão do formulário
            
            const campoA = document.getElementById('campoA');
            const campoB = document.getElementById('campoB');
            const mensagemElement = document.getElementById('mensagem');

            const valorA = parseFloat(campoA.value);
            const valorB = parseFloat(campoB.value);

            if (valorB > valorA) {
                mensagemElement.textContent = 'Formulário válido: O Campo B é maior que o Campo A.';
                mensagemElement.className = 'sucesso';
            } else {
                mensagemElement.textContent = 'Formulário inválido: O Campo B não é maior que o Campo A.';
                mensagemElement.className = 'erro';
            }
        });