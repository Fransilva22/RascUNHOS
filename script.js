// Espera que o DOM esteja completamente carregado
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. SISTEMA DE ACESSIBILIDADE FLUTUANTE
    // ==========================================================================
    const btnAumentar = document.getElementById('btn-aumentar');
    const btnDiminuir = document.getElementById('btn-diminuir');
    const btnTema = document.getElementById('btn-tema');
    const btnFalar = document.getElementById('btn-falar');
    const btnParar = document.getElementById('btn-parar');

    let tamanhoFonteAtual = 100; 
    const htmlElement = document.documentElement;

    // Gerenciador de Escala de Fonte
    btnAumentar.addEventListener('click', () => {
        if (tamanhoFonteAtual < 140) {
            tamanhoFonteAtual += 10;
            htmlElement.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });

    btnDiminuir.addEventListener('click', () => {
        if (tamanhoFonteAtual > 85) {
            tamanhoFonteAtual -= 10;
            htmlElement.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });

    // Alternância Dinâmica de Tema
    btnTema.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        btnTema.innerHTML = isLight ? '🌙' : '☀️';
    });

    // ==========================================================================
    // 2. LEITURA POR VOZ (SpeechSynthesis API)
    // ==========================================================================
    let sinteseVoz = window.speechSynthesis;
    let utterance = null;

    btnFalar.addEventListener('click', () => {
        sinteseVoz.cancel(); // Reseta instâncias anteriores

        const blocosTexto = document.querySelectorAll('.conteudo-bloco');
        let textoCompleto = "";

        // Coleta o conteúdo principal estruturado
        blocosTexto.forEach(bloco => {
            const titulo = bloco.querySelector('h2').innerText;
            const paragrafo = bloco.querySelector('p').innerText;
            textoCompleto += `${titulo}. ${paragrafo}. `;
        });

        if (textoCompleto.trim() !== "") {
            utterance = new SpeechSynthesisUtterance(textoCompleto);
            utterance.lang = 'pt-BR';
            utterance.rate = 1.0;

            btnFalar.innerText = "⏳ Lendo...";
            btnFalar.disabled = true;

            utterance.onend = () => {
                btnFalar.innerText = "🔊 Ouvir";
                btnFalar.disabled = false;
            };
            utterance.onerror = () => {
                btnFalar.innerText = "🔊 Ouvir";
                btnFalar.disabled = false;
            };

            sinteseVoz.speak(utterance);
        }
    });

    btnParar.addEventListener('click', () => {
        if (sinteseVoz) {
            sinteseVoz.cancel();
            btnFalar.innerText = "🔊 Ouvir";
            btnFalar.disabled = false;
        }
    });

    // ==========================================================================
    // 3. ENVIOS E VALIDAÇÃO DE FORMULÁRIO (Clean Code)
    // ==========================================================================
    const cadastroForm = document.getElementById('cadastro-form');

    cadastroForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const dadosFormulario = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            cidade: document.getElementById('cidade').value,
            estado: document.getElementById('estado').value,
            pais: document.getElementById('pais').value
        };

        alert(`Conexão segura estabelecida!\nBem-vindo à rede EcoSystems, ${dadosFormulario.nome}.\nSua região (${dadosFormulario.cidade}-${dadosFormulario.estado}) foi integrada.`);
        cadastroForm.reset();
    });

    // ==========================================================================
    // 4. INTERAÇÃO EM TEMPO REAL - COMENTÁRIOS (Proteção contra XSS)
    // ==========================================================================
    const comentarioForm = document.getElementById('comentario-form');
    const textoComentario = document.getElementById('texto-comentario');
    const comentariosFeed = document.getElementById('comentarios-feed');

    comentarioForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const mensagem = textoComentario.value.trim();
        if (mensagem) {
            const novoComentario = document.createElement('div');
            novoComentario.classList.add('comentario-item');
            const terminalID = `USER_NODE_${Math.floor(Math.random() * 900) + 100}`;

            novoComentario.innerHTML = `
                <span class="autor-tag">${terminalID}</span>
                <p>${escapeHTML(mensagem)}</p>
            `;

            comentariosFeed.insertBefore(novoComentario, comentariosFeed.firstChild);
            textoComentario.value = '';
        }
    });

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, tag => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
        }[tag] || tag));
    }
});