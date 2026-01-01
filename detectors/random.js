const downloadVideo = require("../utils/download");
const { createClip } = require("../utils/clipper");
const { getLatestVideoFromChannel } = require("../utils/channel");

module.exports = async function randomDetector(bot, chatId) {
  try {
    bot.sendMessage(chatId, "Scarico l'ultimo video…");

    const videoUrl = await getLatestVideoFromChannel(process.env.YOUTUBE_CHANNEL_ID);
    const video = await downloadVideo(videoUrl);

    const start = Math.floor(Math.random() * 60);

    const clipPath = await createClip(video, start, 10);

    bot.sendMessage(chatId, "Clip salvata!");
    bot.sendMessage(chatId, clipPath);

  } catch (e) {
    console.error(e);
    bot.sendMessage(chatId, "Errore random.");
  }
};
