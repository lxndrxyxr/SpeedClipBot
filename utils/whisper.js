const { execFile } = require("child_process");
const path = require("path");

async function transcribeLocal(audioPath) {
  const whisperExe = path.join(__dirname, "..", "whisper", "main.exe");
  const modelPath = path.join(__dirname, "..", "whisper", "ggml-small.bin");

  return new Promise((resolve, reject) => {
    execFile(
      whisperExe,
      [
        "-m", modelPath,
        "-f", audioPath,
        "--output-json-full",
        "--language", "it"
      ],
      (err, stdout, stderr) => {
        if (err) return reject(err);

        try {
          const json = JSON.parse(stdout);
          resolve(json);
        } catch (e) {
          reject(e);
        }
      }
    );
  });
}

module.exports = { transcribeLocal };
