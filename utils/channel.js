const axios = require("axios");

async function getLatestVideoFromChannel(channelId) {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const feed = await axios.get(feedUrl);
  const xml = feed.data;

  const videoIdMatch = xml.match(/<yt:videoId>(.*?)<\/yt:videoId>/);
  if (!videoIdMatch) return null;

  return `https://www.youtube.com/watch?v=${videoIdMatch[1]}`;
}

module.exports = { getLatestVideoFromChannel };
