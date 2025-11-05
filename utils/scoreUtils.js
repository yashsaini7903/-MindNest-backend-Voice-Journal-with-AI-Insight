 function calculateScore(tone, sentiment) {
  const toneScore = { Positive: 90, Neutral: 70, Negative: 50 };
  const sentimentScore = { Happy: 90, Sad: 50, Angry: 40, Neutral: 70 };

  const t1 = toneScore[tone] || 70;
  const t2 = sentimentScore[sentiment] || 70;

  return Math.round((t1 + t2) / 2);
}
module.exports = {calculateScore}