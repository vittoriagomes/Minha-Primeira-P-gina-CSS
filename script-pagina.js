document.addEventListener('DOMContentLoaded', () => {
    const saudacao = document.getElementById("saudacao");
    const botaoAcao = document.getElementById("botao-acao");
    const html = document.documentElement; // Referência ao elemento <html>

    // Variável para rastrear o visual atual (padrão é 'light')
    let visualAtual = 'light';

    // 1. Escrever a mensagem de Boas-Vindas no título. (Requisito JS 1)
    // Usando innerText para definir o conteúdo de texto
    saudacao.innerText = "Boas-vindas, Usuário! Seu acesso foi confirmado.";

    // 2. Mudar o texto do botão para uma instrução clara. (Requisito JS 2)
    botaoAcao.innerText = "Alternar para o Modo Noturno";

    // 3. Fazer o botão mudar a cor de fundo da página inteira quando for clicado. (Requisito JS 3)
    // Implementação da alternância de tema
    botaoAcao.onclick = function() {
        if (visualAtual === 'light') {
            // Mudar para o modo noturno
            html.classList.add('dark-mode');
            botaoAcao.innerText = "Alternar para o Modo Claro";
            visualAtual = 'dark';
        } else {
            // Mudar para o modo claro
            html.classList.remove('dark-mode');
            botaoAcao.innerText = "Alternar para o Modo Noturno";
            visualAtual = 'light';
        }

        // Dica de Comando Secreto (Adaptado para trocar o background do body via CSS class)
        // Usamos uma classe no elemento <html> para aplicar as mudanças de tema via CSS,
        // o que é uma prática mais limpa. A cor de fundo do body é alterada pelo CSS.
        // document.body.style.backgroundColor é gerenciado pelo CSS :root e a classe 'dark-mode'.
    };
});