// Countdown Timer Utility - Robust Version

export function getCountdown(post) {
  if (!post) return null;

  const now = new Date();
  const targets = [
    { date: post.last_date ? new Date(post.last_date) : null, title: 'Last Date to Apply', label: 'Hurry! Apply before deadline', color: '#e53935' },
    { date: post.correction_last_date ? new Date(post.correction_last_date) : null, title: 'Correction Last Date', label: 'Correction window closing soon', color: '#fb8c00' },
    { date: post.exam_date ? new Date(post.exam_date) : null, title: 'Exam Date', label: 'Get ready for your exam', color: '#1e88e5' },
    { date: post.result_date ? new Date(post.result_date) : null, title: 'Result Date', label: 'Results coming soon', color: '#43a047' }
  ].filter(t => t.date && !isNaN(t.date) && t.date > now);

  if (targets.length === 0) return null;
  targets.sort((a, b) => a.date - b.date);
  return targets[0];
}
