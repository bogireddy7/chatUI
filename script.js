function sendMessage() {

  const input = document.getElementById("user-input");
  const message = input.value.trim();

  if(message === "") return;

  addMessage(message, "user-message");

  const reply = getBotReply(message);

  setTimeout(() => {
    addMessage(reply, "bot-message");
  }, 500);

  input.value = "";
}

function addMessage(text, className) {
  const chatBox = document.getElementById("chat-box");

  const messageDiv = document.createElement("div");
  messageDiv.classList.add(className);
  messageDiv.innerText = text;

  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {

  const msg = message.toLowerCase();

  if(msg.includes("hi") || msg.includes("hello")){
    return "Hello 👋 How can I help you?";
  }
  else if(msg.includes("how are you")){
    return "I'm just a bot 🤖 but I'm doing great!";
  }
  else if(msg.includes("your name")){
    return "I'm ChatBot Simulator!";
  }
  else if(msg.includes("bye")){
    return "Goodbye! Have a nice day 😊";
  }
  else if(msg.includes("project")){
    return "This is a Chat UI Simulator project using HTML, CSS and JS.";
  }
  else{
    return "Sorry 😅 I don't understand that.";
  }
}
