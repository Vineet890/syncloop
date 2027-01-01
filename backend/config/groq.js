const Groq = require('groq-sdk');

const models = {
    chat: process.env.GROQ_CHAT_MODEL || 'openai/gpt-oss-20b',
    summary: process.env.GROQ_SUMMARY_MODEL || 'openai/gpt-oss-20b',
    transcription: process.env.GROQ_TRANSCRIPTION_MODEL || 'whisper-large-v3-turbo'
};

let client;
function getGroq() {
    if (!process.env.GROQ_API_KEY) throw new Error('AI processing is currently unavailable.');
    if (!client) client = new Groq({ apiKey: process.env.GROQ_API_KEY, maxRetries: 2, timeout: 45000 });
    return client;
}
module.exports = { getGroq, models };
