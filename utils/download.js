const ytdlp = require("yt-dlp-exec");
const path = require("path");

async function downloadVideo(videoUrl) {
  const output = path.join(__dirname, "..", `video_${Date.now()}.mp4`);

  await ytdlp(videoUrl, {
    output,
    format: "mp4"
  });

  return output;
}

module.exports = downloadVideo;
