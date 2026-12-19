
// Get HTML elements
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const clearBtn = document.getElementById("clearBtn");
const searchInput = document.getElementById("searchInput");
const typingIndicator = document.getElementById("typingIndicator");

// Load saved messages
let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

// Track chat changes
let chatVersion = 0;

// Save messages
function saveMessages() {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
}

// Get current time
function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Display messages

// Display messages
function displayMessage(message, sender, time, index) {

    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", sender);

    const messageText = document.createElement("p");
    messageText.textContent = message;

    const senderName = document.createElement("span");
    senderName.textContent =
        (sender === "sent" ? "You" : "Cyber Bot") + " • " + time;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function() {
        deleteMessage(index);
    });

    messageDiv.appendChild(messageText);
    messageDiv.appendChild(senderName);
    messageDiv.appendChild(deleteBtn);

    chatBox.appendChild(messageDiv);
}


// Load saved messages
function loadMessages() {

    chatBox.innerHTML = "";

    messages.forEach(function(msg) {
        displayMessage(msg.text, msg.sender, msg.time || "");
    });

    searchMessages();
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Delete individual message
function deleteMessage(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this message?"
    );

    if (confirmDelete) {

        messages.splice(index, 1);

        saveMessages();

        loadMessages();
    }
}


// Search messages
function searchMessages() {

    const searchText = searchInput.value.toLowerCase().trim();

    const allMessages = chatBox.querySelectorAll(".message");

    let foundMessages = 0;

    allMessages.forEach(function(message) {

        const messageText = message.textContent.toLowerCase();

        if (messageText.includes(searchText)) {
            message.style.display = "";
            foundMessages++;
        } else {
            message.style.display = "none";
        }
    });

    // Show message when no results are found
    let noResults = document.getElementById("noResults");

    if (noResults) {
        noResults.remove();
    }

    if (foundMessages === 0 && searchText !== "") {

        noResults = document.createElement("p");
        noResults.id = "noResults";
        noResults.textContent = "No messages found!";
        noResults.style.color = "#ff00cc";
        noResults.style.textAlign = "center";
        noResults.style.padding = "15px";

        chatBox.appendChild(noResults);
    }
}

// Search event
searchInput.addEventListener("input", searchMessages);

// Random reply function
function randomReply(replies) {
    return replies[Math.floor(Math.random() * replies.length)];
}

// Chatbot reply function
function getBotReply(message) {

    const text = message.toLowerCase().trim();

    if (/\b(hello|hi|hey)\b/.test(text)) {
        return randomReply([
            "Hello! Welcome to Cyber Chat! 😊",
            "Hey there! How is your day?",
            "Hi! Nice to chat with you!",
            "Hello! What would you like to talk about?"
        ]);
    }

    else if (text.includes("how are you")) {
        return randomReply([
            "I'm doing great! Thanks for asking.",
            "I'm fantastic! How about you?",
            "Doing well! Ready to chat with you.",
            "I'm good! Hope you're having a nice day."
        ]);
    }

    else if (text.includes("your name") || text.includes("who are you")) {
        return "I'm Cyber Bot, your virtual assistant!";
    }

    else if (text.includes("help")) {
        return randomReply([
            "Sure! Tell me what you need help with.",
            "I'm here to help. What's the problem?",
            "Of course! Ask me anything."
        ]);
    }

    else if (text.includes("thank")) {
        return randomReply([
            "You're very welcome! 😊",
            "Happy to help!",
            "Anytime! Keep smiling.",
            "No problem!"
        ]);
    }

    else if (text.includes("bye") || text.includes("goodbye")) {
        return randomReply([
            "Goodbye! Have a wonderful day! 👋",
            "See you again soon!",
            "Take care! It was nice chatting with you.",
            "Bye! Come back anytime."
        ]);
    }

    else if (text.includes("good morning")) {
        return "Good morning! Have a wonderful day! ☀️";
    }

    else if (text.includes("good night")) {
        return "Good night! Sweet dreams! 🌙";
    }

    else if (text.includes("love")) {
        return "That's wonderful! Love makes life beautiful. ❤️";
    }

    else if (text.includes("study") || text.includes("exam")) {
        return "Keep working hard! You can achieve your goals. 📚";
    }

    else if (text.includes("happy")) {
        return "That's great! Keep spreading happiness! 😄";
    }

    else if (text.includes("sad")) {
        return "I'm sorry you're feeling sad. Things can get better. 💜";
    }

    else if (text.includes("joke")) {
        return randomReply([
            "Why did the computer go to the doctor? Because it had a virus! 😂",
            "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
            "Why was the JavaScript developer sad? Because they didn't know how to null their feelings! 😄"
        ]);
    }

    else {
        return randomReply([
            "That's interesting! Tell me more. 😄",
            "I see! Can you explain a little more?",
            "Interesting point! What else would you like to share?",
            "Hmm, that's something to think about!",
            "Tell me more about that!",
            "I enjoy our conversation! 😊",
            "Could you share more details?"
        ]);
    }
}

// Send message
function sendMessage() {

    const message = messageInput.value.trim();

    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    const currentVersion = chatVersion;

    messages.push({
        text: message,
        sender: "sent",
        time: getCurrentTime()
    });

    saveMessages();
    loadMessages();

    messageInput.value = "";

    // Generate bot reply
    setTimeout(function() {

        // Stop reply if chat was cleared
        if (currentVersion !== chatVersion) {
            return;
        }

        const reply = getBotReply(message);

        messages.push({
            text: reply,
            sender: "received",
            time: getCurrentTime()
        });

        saveMessages();
        loadMessages();

    }, 700);
}

// Send button event
sendBtn.addEventListener("click", sendMessage);

// Enter key event
messageInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// Clear chat function
function clearChat() {

    const confirmClear = confirm(
        "Are you sure you want to delete all messages?"
    );

    if (confirmClear) {

        chatVersion++;

        messages = [];

        localStorage.removeItem("chatMessages");

        chatBox.innerHTML = "";

        searchInput.value = "";

        alert("Chat cleared successfully!");
    }
}

// Clear button event
clearBtn.addEventListener("click", clearChat);

// Load messages when page opens
loadMessages();
