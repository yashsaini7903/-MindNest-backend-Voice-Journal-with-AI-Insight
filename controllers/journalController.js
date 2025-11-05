const Journal= require( "../models/journalModel.js");
let { analyzeTextWithGemini } =require ("../utils/geminiService.js");
let { processAudio } = require ("../utils/voiceService.js");
let { calculateScore } = require ("../utils/scoreUtils.js");

 const createTextEntry = async (req, res) => {
  const { content ,title} = req.body;
  const aiData = await analyzeTextWithGemini(content);
  const score = calculateScore(aiData.emotion, aiData.sentiment);

  const entry = await Journal.create({
    userId: req.user._id,
    title,
    content,
    tone: aiData.emotion,
    sentiment: aiData.sentiment,
    score,
    aiSummary: aiData.summary,
    transcribedFromVoice: false,
  });

  res.json(entry);
};

 const createVoiceEntry = async (req, res) => {
  const { path } = req.file;
  const voiceData = await processAudio(path);
  const textData = await analyzeTextWithGemini(voiceData.text);
  const score = calculateScore(voiceData.tone, textData.sentiment);

  const entry = await Journal.create({
    userId: req.user._id,
    content: voiceData.text,
    tone: voiceData.tone,
    sentiment: textData.sentiment,
    score,
    aiSummary: textData.summary,
    transcribedFromVoice: true,
  });

  res.json(entry);
};

const getAll = async (req, res) => {
  const entries = await Journal.find().sort({ createdAt: -1 });
  res.json(entries);
};

 const getUserEntries = async (req, res) => {
  const entries = await Journal.findById(  req.user._id ).sort({ createdAt: -1 });
  res.json(entries);
};

module.exports = {getUserEntries,createTextEntry,createVoiceEntry, getAll  }
