
let recognition;

function initSpeech() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
}

initSpeech();


async function askAI(text) {
    const response = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: text })
    });
    const data = await response.json();
    return data.reply;
}

function addMessage(role, text) {
    messages.push({ role, text });
    renderChat();
}


function startListening() {
    recognition.start();
}

recognition.onresult = async function (event) {
    const userText = event.results[0][0].transcript;

    addMessage("You", userText);

    const aiReply = await askAI(userText);

    addMessage("AI", aiReply);
    speak(aiReply);
};


function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "hi-IN";   // Hindi voice
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}

const messages = [];

function renderChat() {
    const chat = document.getElementById("chat");
    chat.innerHTML = "";

    messages.forEach(msg => {
        const div = document.createElement("div");
        div.className = msg.role;
        div.innerText = msg.text;
        chat.appendChild(div);
    });

    chat.scrollTop = chat.scrollHeight;
}



