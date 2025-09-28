let anonymousMode = true;

const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send');
const anonymousBtn = document.getElementById('anonymous-mode');

// Toggle anonymous mode
anonymousBtn.addEventListener('click', () => {
    anonymousMode = !anonymousMode;
    alert('Anonymous Mode: ' + (anonymousMode ? 'ON' : 'OFF'));
});

// Fetch and display messages
function loadMessages() {
    fetch('/messages')
        .then(res => res.json())
        .then(data => {
            chatBox.innerHTML = '';
            data.forEach(msg => {
                const div = document.createElement('div');
                div.classList.add('message');
                div.classList.add(msg.username === 'Anonymous' ? 'anonymous' : 'user');
                div.innerHTML = `<strong>${msg.username}</strong>: ${msg.message} <small>${new Date(msg.timestamp).toLocaleTimeString()}</small>`;
                chatBox.appendChild(div);
            });
            chatBox.scrollTop = chatBox.scrollHeight;
        });
}

// Send message
sendBtn.addEventListener('click', () => {
    const message = messageInput.value.trim();
    if (!message) return;

    fetch('/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: anonymousMode ? 'Anonymous' : 'You', message })
    }).then(() => {
        messageInput.value = '';
        loadMessages();
    });
});

// Load messages every 2 seconds
setInterval(loadMessages, 2000);
loadMessages();
