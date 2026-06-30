// --- 1. Lógica do Scroll Reveal (Revelar ao rolar a página) ---
const elementsToAnimate = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

elementsToAnimate.forEach(el => observer.observe(el));


// --- 2. Lógica do Lightbox (Imagem em ecrã inteiro) ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const botaoFecharLightbox = document.querySelector('.fechar-lightbox');
const imagemDashboard = document.querySelector('.dashboard-img');

if(imagemDashboard) {
    imagemDashboard.addEventListener('click', () => {
        lightboxImg.src = imagemDashboard.src; 
        lightbox.classList.add('ativo');
    });
}

const fecharLightbox = () => lightbox.classList.remove('ativo');

if(botaoFecharLightbox) {
    botaoFecharLightbox.addEventListener('click', fecharLightbox);
}

if(lightbox) {
    lightbox.addEventListener('click', (evento) => {
        if (evento.target !== lightboxImg) fecharLightbox();
    });
}


// --- 3. Botão Voltar ao Início e Efeitos Paralaxe ---
const btnTop = document.getElementById('btn-top');
const parallaxElements = document.querySelectorAll('.features::before');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        btnTop.classList.add('visible');
    } else {
        btnTop.classList.remove('visible');
    }

    const scrollOffset = window.scrollY;
    parallaxElements.forEach(el => {
        const speed = 0.05; 
        el.style.transform = `translateY(${scrollOffset * speed}px)`;
    });
});

if(btnTop) {
    btnTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


// --- 4. Alternador de Preços (Mensal / Anual) ---
const billingToggle = document.getElementById('billing-toggle');
const priceAmounts = document.querySelectorAll('.amount');

if(billingToggle) {
    billingToggle.addEventListener('change', () => {
        priceAmounts.forEach(price => {
            const monthlyPrice = price.getAttribute('data-monthly');
            const annualPrice = price.getAttribute('data-annual');
            
            price.style.opacity = '0';
            price.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                price.textContent = billingToggle.checked ? annualPrice : monthlyPrice;
                price.style.opacity = '1';
                price.style.transform = 'scale(1)';
            }, 150); 
        });
    });
}


// --- 5. Seleção de Cartões de Preço ---
const cartoesPreco = document.querySelectorAll('.price-card');

cartoesPreco.forEach(cartao => {
    cartao.addEventListener('click', () => {
        cartoesPreco.forEach(c => {
            c.classList.remove('selecionado');
            c.classList.remove('popular');
        });
        cartao.classList.add('selecionado');
    });
});


// --- 6. Modal de Conversão ---
const modalConversao = document.getElementById('modal-conversao');
const btnFecharModal = document.querySelector('.fechar-modal');
const formConversao = document.getElementById('form-conversao');
const mensagemSucesso = document.getElementById('mensagem-sucesso');
const botoesAcaoPreco = document.querySelectorAll('.price-card a');

botoesAcaoPreco.forEach(botao => {
    botao.addEventListener('click', (evento) => {
        evento.preventDefault(); 
        modalConversao.classList.add('ativo');
    });
});

const fecharModalConversao = () => {
    modalConversao.classList.remove('ativo');
    setTimeout(() => {
        formConversao.style.display = 'block';
        mensagemSucesso.style.display = 'none';
        formConversao.reset();
    }, 300);
};

if(btnFecharModal) {
    btnFecharModal.addEventListener('click', fecharModalConversao);
}

if(modalConversao) {
    modalConversao.addEventListener('click', (evento) => {
        if (evento.target === modalConversao) fecharModalConversao();
    });
}

// Fechar modais e lightboxes com a tecla "Esc"
document.addEventListener('keydown', (evento) => {
    if (evento.key === "Escape") {
        if(lightbox && lightbox.classList.contains('ativo')) fecharLightbox();
        if(modalConversao && modalConversao.classList.contains('ativo')) fecharModalConversao();
    }
});

// Simulação de Envio do Formulário do Modal
if(formConversao) {
    formConversao.addEventListener('submit', (evento) => {
        evento.preventDefault(); 
        formConversao.style.display = 'none';
        mensagemSucesso.style.display = 'block';
        setTimeout(() => fecharModalConversao(), 3500);
    });
}