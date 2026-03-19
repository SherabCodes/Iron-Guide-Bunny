document.addEventListener("DOMContentLoaded", () => {
  const chatWindow = document.getElementById("chat-window");
  const userInput = document.getElementById("user-input");
  const sendBtn = document.getElementById("send-btn");

  function addMessage(sender, message) {
    const div = document.createElement("div");
    div.textContent =
      sender === "user" ? "You: " + message : "🐰 Bunny: " + message;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage("user", message);
    userInput.value = "";

    try {
      const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await res.json();

      if (data.reply) {
        addMessage("bunny", data.reply);
      } else {
        addMessage("bunny", "⚠️ " + (data.error || "Something went wrong"));
      }
      
    } catch (err) {
      addMessage("bunny", "Oops! Could not reach the server.");
      console.error(err);
    }
  }

  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
