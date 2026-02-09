export async function initChatbot() {
    const toggle = document.getElementById('chat-toggle');
    const windowEl = document.getElementById('chat-window');
    const messagesEl = document.getElementById('chat-messages');
    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');

    let chatData = null;
    try {
        const response = await fetch('js/chatbot.json');
        chatData = await response.json();
    } catch (error) { console.error("Erreur JSON", error); return; }

    if (!messagesEl.innerHTML) addMessage('bot', chatData.config.welcomeMessage);

    toggle.addEventListener('click', () => {
        const isHidden = windowEl.style.display === 'none' || windowEl.style.display === '';
        windowEl.style.display = isHidden ? 'flex' : 'none';
    });

    const handleSend = () => {
        const text = input.value.trim().toLowerCase();
        if (!text) return;
        addMessage('user', input.value);
        input.value = '';
        setTimeout(() => {
            const response = findResponse(text);
            addMessage('bot', response);
        }, 600);
    };

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => e.key === 'Enter' && handleSend());

    function findResponse(userInput) {
        for (const intent of chatData.intents) {
            if (intent.triggers.some(trigger => userInput.includes(trigger))) return intent.response;
        }
        return chatData.default;
    }

    function addMessage(sender, text) {
        const div = document.createElement('div');
        div.className = `chat-msg ${sender}`;
        div.innerHTML = text;
        messagesEl.appendChild(div);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }
}