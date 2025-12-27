export function decide(confidence: number) {
  const safeConfidence = Math.max(0, Math.min(1, confidence));

  return {
    requiresHumanReview: safeConfidence < 0.85
  };
}
