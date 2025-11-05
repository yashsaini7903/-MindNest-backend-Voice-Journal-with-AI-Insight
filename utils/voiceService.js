const axios = require("axios");
const fs = require ("fs");

 async function processAudio(filePath) {
  try {
    // Step 1: Upload audio
    const upload = await axios.post(
      "https://api.assemblyai.com/v2/upload",
      fs.createReadStream(filePath),
      { headers: { authorization: process.env.ASSEMBLYAI_KEY } }
    );

    // Step 2: Request transcription + sentiment
    const transcript = await axios.post(
      "https://api.assemblyai.com/v2/transcript",
      {
        audio_url: upload.data.upload_url,
        sentiment_analysis: true
      },
      { headers: { authorization: process.env.ASSEMBLYAI_KEY } }
    );

    // Step 3: Poll until finished
    let result;
    do {
      result = await axios.get(
        `https://api.assemblyai.com/v2/transcript/${transcript.data.id}`,
        { headers: { authorization: process.env.ASSEMBLYAI_KEY } }
      );
      await new Promise((r) => setTimeout(r, 3000)); // wait 3 sec
    } while (result.data.status !== "completed");

    return {
      text: result.data.text,
      tone: result.data.sentiment_analysis_results?.[0]?.sentiment || "Neutral",
    };
  } catch (err) {
    console.error("Voice Processing Error:", err.message);
    return { text: "", tone: "Neutral" };
  }
}
module.exports = {processAudio}
