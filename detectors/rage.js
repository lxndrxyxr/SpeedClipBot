const downloadVideo = require("../utils/download");
const { extractAudio, createClip } = require("../utils/clipper");
const { transcribeLocal } = require("../utils/whisper");
const { getLatestVideoFromChannel } = require("../utils/channel");

const RAGE = ["wtf", "bro what", "noooo", "brooo", "ma che", "incazz", "rage"];

module.exports = async function rageDetector(bot, chatId) {
  try {
    bot.sendMessage(chatId, "Scarico l'ultimo video…");

    const videoUrl = await getLatestVideoFromChannel(process.env.YOUTUBE_CHANNEL_ID);
    const video = await downloadVideo(videoUrl);

    bot.sendMessage(chatId, "Estraggo audio…");
    const audio = await extractAudio(video);

    bot.sendMessage(chatId, "Trascrivo…");
    const t = await transcribeLocal(audio);
    const segments = t.segments || [];

    const match = segments.find(s =>
      RAGE.some(k => s.text.toLowerCase().includes(k))
    );

    if (!match) return bot.sendMessage(chatId, "Nessun momento rage trovato.");

    const clipPath = await createClip(video, Math.max(match.start - 3, 0), 10);

    bot.sendMessage(chatId, "Clip salvata!");
    bot.sendMessage(chatId, clipPath);

  } catch (e) {
    console.error(e);
    bot.sendMessage(chatId, "Errore rage.");
  }
};
