const cron = require ('node-cron');
const Journal = require ('../models/journalModel.js');
let { analyzeTextWithGemini } = require ('../utils/geminiService.js');

cron.schedule('0 0 * * 0', async () => { // Every Sunday
  const lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const entries = await Journal.find({ createdAt: { $gte: lastWeek } });

  const combinedText = entries.map(e => e.content).join('\n');
  const weeklyReport = await analyzeTextWithGemini(`Summarize my past week: ${combinedText}`);

  // Store or email the report
  console.log("Weekly report generated:", weeklyReport.summary);
});
