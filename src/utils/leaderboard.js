/** Leaderboard ranking — latest score per participant, ties broken by faster duration. */

export function normalizeParticipantKey(name) {
  return (name || 'Anonymous').trim().toLowerCase() || 'anonymous';
}

function bucketKeyForAttempt(attempt, groupByQuiz) {
  const nameKey = normalizeParticipantKey(attempt.participantName);
  if (!groupByQuiz) return nameKey;
  const quiz = attempt.quizId || 'quiz-1';
  return `${quiz}::${nameKey}`;
}

export function attemptSubmittedAt(attempt) {
  const client = attempt.clientSubmittedAt;
  if (client) {
    const ms = Date.parse(client);
    if (!Number.isNaN(ms)) return ms;
  }
  const server = attempt.submittedAt;
  if (server?.toDate) return server.toDate().getTime();
  if (server?.seconds) return server.seconds * 1000;
  return 0;
}

export function aggregateAttemptsByParticipant(rawAttempts, { groupByQuiz = false } = {}) {
  const buckets = new Map();

  for (const attempt of rawAttempts) {
    const key = bucketKeyForAttempt(attempt, groupByQuiz);
    if (!buckets.has(key)) {
      buckets.set(key, {
        displayName: (attempt.participantName || '').trim() || 'Anonymous',
        quizId: attempt.quizId || 'quiz-1',
        quizLabel: attempt.quizLabel || null,
        attempts: [],
      });
    }
    buckets.get(key).attempts.push(attempt);
  }

  return [...buckets.values()].map(({ displayName, quizId, quizLabel, attempts }) => {
    const byRecent = [...attempts].sort((a, b) => attemptSubmittedAt(b) - attemptSubmittedAt(a));
    const latest = byRecent[0];
    const department = (latest.department ?? '').toString().trim();

    return {
      name: displayName,
      department,
      quizId,
      quizLabel: quizLabel || latest.quizLabel || null,
      attemptCount: attempts.length,
      marksObtained: Number(latest.marksObtained) || 0,
      totalMarks: Number(latest.totalMarks) || 0,
      percentage: Number(latest.percentage) || 0,
      durationMs: typeof latest.durationMs === 'number' ? latest.durationMs : null,
      completedAt: attemptSubmittedAt(latest),
      latestAttemptId: latest.id,
    };
  });
}

export function compareLeaderboardRows(a, b) {
  if (b.marksObtained !== a.marksObtained) return b.marksObtained - a.marksObtained;
  const da = a.durationMs ?? Number.POSITIVE_INFINITY;
  const db = b.durationMs ?? Number.POSITIVE_INFINITY;
  if (da !== db) return da - db;
  if (a.completedAt !== b.completedAt) return a.completedAt - b.completedAt;
  return a.name.localeCompare(b.name);
}

/**
 * Rank matches sort order: higher score first, then faster duration, then earlier submit.
 * Each row gets a distinct position so ties are broken by submission time when duration is missing.
 */
export function assignPositions(sortedRows) {
  return sortedRows.map((row, index) => ({
    ...row,
    position: index + 1,
  }));
}

export function buildLeaderboard(rawAttempts, options) {
  const aggregated = aggregateAttemptsByParticipant(rawAttempts, options);
  const sorted = [...aggregated].sort(compareLeaderboardRows);
  return assignPositions(sorted);
}

export function formatDuration(durationMs) {
  if (durationMs == null || durationMs < 0 || !Number.isFinite(durationMs)) return '—';
  const totalSeconds = Math.round(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
}

export function formatCompletedAt(ms) {
  if (!ms) return '—';
  return new Date(ms).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

const DATE_FILTERS = {
  all: () => true,
  '7d': row => row.completedAt >= Date.now() - 7 * 24 * 60 * 60 * 1000,
  '30d': row => row.completedAt >= Date.now() - 30 * 24 * 60 * 60 * 1000,
  month: row => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    return row.completedAt >= start;
  },
};

export function filterLeaderboard(rows, { dateFilter = 'all', attemptFilter = 'all', scoreMin = null }) {
  let list = rows;

  if (dateFilter && DATE_FILTERS[dateFilter]) {
    list = list.filter(DATE_FILTERS[dateFilter]);
  }

  if (attemptFilter === 'single') {
    list = list.filter(row => row.attemptCount === 1);
  } else if (attemptFilter === 'multiple') {
    list = list.filter(row => row.attemptCount > 1);
  }

  if (scoreMin != null && scoreMin !== '') {
    const min = Number(scoreMin);
    if (!Number.isNaN(min)) {
      list = list.filter(row => row.marksObtained >= min);
    }
  }

  return assignPositions([...list].sort(compareLeaderboardRows));
}

export function sortLeaderboard(rows, scoreSort = 'high') {
  const sorted = [...rows].sort((a, b) => {
    if (scoreSort === 'low') return compareLeaderboardRows(b, a);
    return compareLeaderboardRows(a, b);
  });
  return assignPositions(sorted);
}