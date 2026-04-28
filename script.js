document.addEventListener('DOMContentLoaded', () => {
    // Stars generation for Hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const starsContainer = document.createElement('div');
        starsContainer.classList.add('stars-container');
        heroSection.appendChild(starsContainer);

        // Generate 80 stars
        for (let i = 0; i < 80; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            // Randomize properties
            // Size: 0.5px to 3px
            const size = Math.random() * 2.5 + 0.5; 
            // Position: Random across width and height
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            // Animation duration: 2s to 5s
            const duration = Math.random() * 3 + 2; 
            // Delay: Random up to 5s for natural flow
            const delay = Math.random() * 5; 
            
            // Apply styles
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${posX}%`;
            star.style.top = `${posY}%`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;
            
            // Append star to container
            starsContainer.appendChild(star);
        }
    }

    // Assistant Chatbot Logic with "Expert AI" Knowledge
    const assistantBubble = document.getElementById('assistantBubble');
    const assistantChat = document.getElementById('assistantChat');
    const closeChat = document.getElementById('closeChat');
    const sendChat = document.getElementById('sendChat');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');

    const flowriaKnowledge = [
        { keywords: ['oui', 'ok', 'd\'accord', 'volontiers', 'yes', 'ouais', 'vas-y'], response: "C'est noté ! Vous pouvez nous contacter directement par email ici : <a href='mailto:contact.flowria.ai@gmail.com' class='chat-link'>contact.flowria.ai@gmail.com</a>. Un conseiller reviendra vers vous très rapidement." },
        { keywords: ['prix', 'tarif', 'offre', 'combien', 'coût'], response: "Nous proposons deux offres principales : l'offre 'Développement' pour démarrer rapidement avec un suivi personnalisé, et l'offre 'Sur-mesure' pour des projets IA complexes et des automatisations avancées. Souhaitez-vous un devis personnalisé ?" },
        { keywords: ['service', 'faites', 'proposez', 'pouvez'], response: "Flowria.ai est expert en Automatisation & IA (Make/n8n), Réceptionnistes IA vocaux, Applications Web sur-mesure et Sites Web Premium. Quel domaine vous intéresse le plus ?" },
        { keywords: ['automatisation', 'make', 'n8n', 'workflow'], response: "Nous utilisons Make et n8n pour connecter vos outils (CRM, Gmail, Slack, etc.) et automatiser vos processus répétitifs. Cela permet de gagner des dizaines d'heures par semaine." },
        { keywords: ['ia', 'intelligence artificielle', 'agent'], response: "Nous créons des agents IA intelligents capables de qualifier vos prospects, répondre à vos clients 24/7 ou analyser vos données métiers." },
        { keywords: ['contact', 'appel', 'rendez-vous', 'rdv'], response: "Vous pouvez réserver un appel gratuit directement via le bouton 'Démarrer un projet' ou via notre formulaire de contact en bas de page." },
        { keywords: ['délais', 'temps', 'rapide'], response: "Grâce à nos processus optimisés, nous pouvons livrer des solutions clés en main en seulement quelques jours pour les projets standards." }
    ];

    const getAIResponse = (userText) => {
        const text = userText.toLowerCase();
        for (const item of flowriaKnowledge) {
            if (item.keywords.some(k => text.includes(k))) {
                return item.response;
            }
        }
        return "C'est une excellente question. En tant qu'expert chez Flowria.ai, je peux vous confirmer que nous pouvons adapter nos solutions IA à vos besoins spécifiques. Souhaitez-vous que je vous mette en relation avec un conseiller pour approfondir cela ?";
    };

    if (assistantBubble && assistantChat) {
        assistantBubble.addEventListener('click', () => {
            assistantChat.classList.toggle('active');
        });

        closeChat.addEventListener('click', () => {
            assistantChat.classList.remove('active');
        });

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (text === '') return;

            const userMsg = document.createElement('p');
            userMsg.classList.add('user-msg');
            userMsg.textContent = text;
            chatBody.appendChild(userMsg);

            chatInput.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;

            setTimeout(() => {
                const botMsg = document.createElement('p');
                botMsg.classList.add('bot-msg');
                botMsg.innerHTML = getAIResponse(text);
                chatBody.appendChild(botMsg);
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 800);
        };

        sendChat.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // Service Modal Logic
    const modal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('modalBody');
    const serviceCards = document.querySelectorAll('.service-card');
    const closeModalElements = document.querySelectorAll('.close-modal, .close-modal-btn');

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const details = card.querySelector('.service-details').innerHTML;
            modalBody.innerHTML = details;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Empêche le défilement
        });
    });

    closeModalElements.forEach(el => {
        el.addEventListener('click', (e) => {
            if (el.classList.contains('close-modal-btn')) {
                // Laisse le lien #contact fonctionner
            } else {
                e.preventDefault();
            }
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});
