/**
 * Project: Trading Dashboard UI - Chatbot Specific JavaScript
 * Description: JavaScript for a simple AI chatbot functionality.
 * Author: Your Name/AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if on the chatbot page before initializing
    if (!document.getElementById('chat-window')) {
        return;
    }

    const chatWindow = document.getElementById('chat-window');
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-btn');
    const typingIndicator = document.getElementById('typing-indicator');
    const userAvatarUrl = document.querySelector('.user-profile .user-avatar')?.src || 'https://i.pravatar.cc/300?img=68';
    const botAvatarUrl = 'https://i.pravatar.cc/300?img=11'; // A different avatar for the bot

    // Ensure bot-avatar.png exists for the default bot message, otherwise use dynamic URL
    // For now, I'll update the initial bot message to use the dynamic URL directly.
    document.querySelector('.bot-message .message-avatar').src = botAvatarUrl;

    /**
     * Appends a message to the chat window.
     * @param {string} message - The message text.
     * @param {string} sender - 'user' or 'bot'.
     */
    function appendMessage(message, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', `${sender}-message`);
        messageElement.setAttribute('aria-label', `${sender} message at ${new Date().toLocaleTimeString()}`);

        const avatar = document.createElement('img');
        avatar.classList.add('message-avatar');
        avatar.src = sender === 'user' ? userAvatarUrl : botAvatarUrl;
        avatar.alt = sender === 'user' ? 'User Avatar' : 'Bot Avatar';
        if (sender === 'bot') avatar.classList.add('bot-avatar'); // Add specific class for bot avatar border color

        const textParagraph = document.createElement('p');
        textParagraph.textContent = message;

        const timeSpan = document.createElement('span');
        timeSpan.classList.add('message-time');
        const now = new Date();
        timeSpan.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        if (sender === 'user') {
            messageElement.appendChild(timeSpan);
            messageElement.appendChild(textParagraph);
            messageElement.appendChild(avatar);
        } else {
            messageElement.appendChild(avatar);
            messageElement.appendChild(textParagraph);
            messageElement.appendChild(timeSpan);
        }

        // Insert new message before typing indicator
        chatWindow.insertBefore(messageElement, typingIndicator);
        chatWindow.scrollTop = chatWindow.scrollHeight; // Scroll to the bottom
    }

    /**
     * Shows the typing indicator.
     */
    function showTypingIndicator() {
        if (typingIndicator) {
            typingIndicator.style.display = 'flex';
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }
    }

    /**
     * Hides the typing indicator.
     */
    function hideTypingIndicator() {
        if (typingIndicator) {
            typingIndicator.style.display = 'none';
        }
    }

    /**
     * Simulates an AI chatbot response based on user input.
     * @param {string} userInput - The message from the user.
     */
    function getBotResponse(userInput) {
        showTypingIndicator(); // Show typing indicator immediately
        const lowerCaseInput = userInput.toLowerCase().trim();
        let response = "I'm sorry, I don't understand that question yet. Please ask about market data, trading, or account inquiries.";
        let delay = 1000 + Math.random() * 1000; // Add some randomness to typing delay

        if (lowerCaseInput.includes("hello") || lowerCaseInput.includes("hi")) {
            response = "Hello there! How can I assist you with your trading today?";
        } else if (lowerCaseInput.includes("how are you")) {
            response = "I'm an AI, so I don't have feelings, but I'm ready to help! How can I be useful?";
        } else if (lowerCaseInput.includes("bitcoin price") || lowerCaseInput.includes("btc price")) {
            const btcPrice = (60000 + Math.random() * 10000).toFixed(2);
            response = `The current mock price of Bitcoin (BTC) is approximately $${btcPrice}. Prices are constantly fluctuating!`;
            delay = 1500 + Math.random() * 500;
        } else if (lowerCaseInput.includes("ethereum price") || lowerCaseInput.includes("eth price")) {
            const ethPrice = (3000 + Math.random() * 500).toFixed(2);
            response = `The current mock price of Ethereum (ETH) is about $${ethPrice}.`;
            delay = 1500 + Math.random() * 500;
        } else if (lowerCaseInput.includes("trading tips") || lowerCaseInput.includes("advice")) {
            response = "While I cannot give financial advice, I can suggest keeping an eye on market news, setting stop-loss orders, and diversifying your portfolio!";
            delay = 2000 + Math.random() * 500;
        } else if (lowerCaseInput.includes("open trade") || lowerCaseInput.includes("buy crypto")) {
            response = "To open a trade, please navigate to the 'Dashboard' or 'Portfolio' section and select the asset you wish to trade. I can't execute trades directly from here.";
            delay = 2000 + Math.random() * 500;
        } else if (lowerCaseInput.includes("what is tradepulse")) {
            response = "TradePulse is your modern trading dashboard, designed to provide real-time market data, portfolio tracking, and market news in a sleek, user-friendly interface.";
            delay = 2000 + Math.random() * 500;
        } else if (lowerCaseInput.includes("thank you") || lowerCaseInput.includes("thanks")) {
            response = "You're most welcome! Is there anything else I can help you with?";
        } else if (lowerCaseInput.includes("who made you")) {
            response = "I am an AI assistant developed to help you navigate the TradePulse dashboard and provide quick market info.";
        } else if (lowerCaseInput.includes("weather")) {
            response = "I'm sorry, I'm a trading assistant. I don't have access to real-time weather information.";
        }

        setTimeout(() => {
            hideTypingIndicator(); // Hide typing indicator before appending response
            appendMessage(response, 'bot');
        }, delay);
    }

    /**
     * Handles sending a message from the input field.
     */
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            appendMessage(message, 'user');
            chatInput.value = '';
            getBotResponse(message);
        }
    }

    // --- Event Listeners ---
    sendButton.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Update the bot avatar in the initial message in case the default URL changed
    document.querySelector('.bot-message .message-avatar').src = botAvatarUrl;
});