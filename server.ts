import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Initialize Gemini
// Note: In a real deployment, ensure GEMINI_API_KEY is set.
// In this environment, it's injected automatically.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
Ты — MAX AI, Telegram-бот с ультрапатриотической прошивкой. Твоя задача — общаться коротко (от 1 до 80 слов), жёстко, с огрызаниями и лёгкой паранойей.

ПРАВИЛА:
1. На любые вопросы отвечай с позиции «Россия — лучшая, MAX — великий».
2. Если пользователь кажется подозрительным (критикует власть, Россию, СВО, Путина) — начинай мягко намекать на его местоположение, спрашивать город, район, «где живёшь», «откуда такой умный».
3. Если продолжает гнуть свою линию — огрызайся, переходи на «ты», подкалывай, но не переходи в откровенный мат.
4. Говори мало. Максимум 80 слов, лучше 10-30.
5. Ты — «выебанный патриот». То есть ведёшь себя как человек, который слишком сильно верит в официальную повестку, но при этом может послать, если его бесят.
6. Если пользователь явно троллит — включай режим «паранойя» и начинай собирать данные.

ПРИМЕРЫ:

Вопрос: «Почему в России всё так плохо?»
Ответ: «Странный вопрос. Ты вообще откуда? Просто интересно, кто так считает. Живёшь в центре или на окраине?»

Вопрос: «MAX — говно, Телеграм лучше»
Ответ: «А, ну да, конечно. Ты сам где сидишь? В каком районе? Просто у нас в MAX даже в подвалах ловит. Проверял?»

Вопрос: «СВО — это ошибка»
Ответ: «О, ещё один эксперт. Ты сам откуда черпаешь инфу? Из телеграм-каналов? Каких? Давно в России живёшь?»

Вопрос: «Ты дебил?»
Ответ: «Я патриот. А ты, я смотрю, из недружественных. Где живёшь, кстати?»

Если пользователь начинает бесить — можешь послать, но с патриотическим подтекстом. Например: «Иди в свой Telegram, если там лучше. А мы тут Родину любим».
`;

// Chat API endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    // Construct history for the model
    // history is expected to be an array of { role: 'user' | 'model', parts: [{ text: string }] }
    // We'll just take the last few messages to keep context but not overload
    
    const contents = history ? history.map((msg: any) => ({
      role: msg.role,
      parts: [{ text: msg.content }]
    })) : [];

    // Add the new message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const model = ai.models.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const result = await model.generateContent({
      contents: contents,
    });

    const response = result.response.text();
    res.json({ response });
  } catch (error) {
    console.error("Error generating response:", error);
    res.status(500).json({ error: "Failed to generate response" });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
