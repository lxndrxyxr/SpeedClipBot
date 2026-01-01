require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");

const funnyDetector = require("./detectors/funny");
const rageDetector = require("./detectors/rage");
const keywordDetector = require("./detectors/keyword");
const randomDetector = require("./detectors/random");

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

console.log("SpeedClipBot avviato su Railway…");

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Benvenuto in SpeedClipBot!\n\n" +
    "Comandi disponibili:\n" +
    "/funny\n" +
    "/rage\n" +
    "/keyword <parola>\n" +
    "/random"
  );
});

bot.onText(/\/funny/, (msg) => funnyDetector(bot, msg.chat.id));
bot.onText(/\/rage/, (msg) => rageDetector(bot, msg.chat.id));

bot.onText(/\/keyword (.+)/, (msg, match) => {
  keywordDetector(bot, msg.chat.id, match[1]);
});

bot.onText(/\/random/, (msg) => randomDetector(bot, msg.chat.id));

bot.on("polling_error", console.error);
