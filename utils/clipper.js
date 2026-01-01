const ffmpeg = require("fluent-ffmpeg");
const ffmpegPath = require("ffmpeg-static");
const path = require("path");

ffmpeg.setFfmpegPath(ffmpegPath);

function createClip(inputPath, startSeconds, durationSeconds) {
  return new Promise((resolve, reject) => {
    const output = path.join(__dirname, "..", "clips", `clip_${Date.now()}.mp4`);

    ffmpeg(inputPath)
      .setStartTime(startSeconds)
      .setDuration(durationSeconds)
      .output(output)
      .on("end", () => resolve(output))
      .on("error", reject)
      .run();
  });
}

function extractAudio(inputPath) {
  return new Promise((resolve, reject) => {
    const output = path.join(__dirname, "..", `audio_${Date.now()}.wav`);

    ffmpeg(inputPath)
      .noVideo()
      .audioCodec("pcm_s16le")
      .audioFrequency(16000)
      .audioChannels(1)
      .format("wav")
      .output(output)
      .on("end", () => resolve(output))
      .on("error", reject)
      .run();
  });
}

module.exports = { createClip, extractAudio };
