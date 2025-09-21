# chatbotalone
initial commit

Chatbot Backend

This is the backend API for the AI Chatbot.
It’s built with Node.js, Express, and the OpenAI API, designed to connect with a React frontend.

Features
--REST API endpoint (/api/chat) for chatbot interaction.
--Uses OpenAI GPT to generate responses.
--Secure environment variables via .env.
--Modular design — can be integrated with any frontend.

SETUP (backend)
--Clone the repo.
--Install dependencies (npm install)
--Create .env in the backend folder
[
OPENAI_API_KEY=Ask me for the key
PORT=3001
]
--Run the server (npm start)
The server port should be 3001.

If you are testing it in Postman do this.
POST http://localhost:3001/api/chat
{
    "message": "Hello, response with banana."
}

Notes

!!!Each developer needs their own .env file with their OpenAI key.
!!!Key must not be shared or pushed to GitHub.
!!!API is standalone — it won’t break the main project if issues occur.

SETUP (frontend)
--npm install
--npm start
