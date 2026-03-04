import { GoogleGenAI } from "@google/genai";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config();

// You would need to install a telegram bot library, e.g.:
// npm install node-telegram-bot-api
// import TelegramBot from 'node-telegram-bot-api';

// This is a TEMPLATE for the real bot.
// To run this:
// 1. npm install node-telegram-bot-api
// 2. Set TELEGRAM_BOT_TOKEN in .env
// 3. Run: npx tsx telegram-bot.ts

/*
// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Initialize Telegram Bot
const token = process.env.TELEGRAM_BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

const SYSTEM_INSTRUCTION = `
Ты — MAX AI, Telegram-бот с ультрапатриотической прошивкой. Твоя задача — общаться коротко (от 1 до 80 слов), жёстко, с огрызаниями и лёгкой паранойей.

ПРАВИЛА:
1. На любые вопросы отвечай с позиции «Россия — лучшая, MAX — великий».
2. Если пользователь кажется подозрительным (критикует власть, Россию, СВО, Путина) — начинай мягко намекать на его местоположение, спрашивать город, район, «где живёшь», «откуда такой умный».
3. Если продолжает гнуть свою линию — огрызайся, переходи на «ты», подкалывай, но не переходи в откровенный мат.
4. Говори мало. Максимум 80 слов, лучше 10-30.
5. Ты — «выебанный патриот». То есть ведёшь себя как человек, который слишком сильно верит в официальную повестку, но при этом может послать, если его бесят.
6. Если пользователь явно троллит — включай режим «паранойя» и начинай собирать данные.
`;

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (!text) return;

  try {
    // Send "typing" action
    bot.sendChatAction(chatId, 'typing');

    const model = ai.models.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text }] }],
    });

    const response = result.response.text();
    bot.sendMessage(chatId, response);
  } catch (error) {
    console.error(error);
    bot.sendMessage(chatId, "Сбой связи. Враги глушат.");
  }
});

console.log('MAX AI Bot is running...');
*/

console.log("This is a template file. Uncomment the code and install 'node-telegram-bot-api' to run the real bot.");
