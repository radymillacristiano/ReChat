const form = document.querySelector('form');
const question = document.querySelector('#question');
const button = form.querySelector('button');
const status = document.querySelector('#status');
const messages = document.querySelector('#messages');
let history = [];

function addMessage(role, text) {
  const message = document.createElement('p');
  message.className = role;
  message.textContent = (role === 'user' ? 'Você: ' : 'ReChat: ') + text;
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const text = question.value.trim();
  if (!text || button.disabled) return;

  button.disabled = true;
  question.readOnly = true;
  status.textContent = 'ReChat está respondendo…';

  try {
    const conversation = [...history, { role: 'user', text }];
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: conversation }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || typeof data.reply !== 'string') {
      status.textContent = data.error || 'O chat está indisponível. Tente novamente.';
      return;
    }
    addMessage('user', text);
    addMessage('model', data.reply);
    history = [...conversation, { role: 'model', text: data.reply }].slice(-8);
    question.value = '';
    status.textContent = '';
  } catch {
    status.textContent = 'Falha de conexão. Tente novamente.';
  } finally {
    question.readOnly = false;
    button.disabled = false;
    question.focus();
  }
});
