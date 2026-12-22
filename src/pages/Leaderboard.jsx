import { Medal, RefreshCw, Trophy } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getQuizCatalogItem } from '../data/quizCatalog.js';
import { sortedQuizCatalog } from '../utils/quizRegistry.js';
import {
  buildLeaderboard,
  filterLeaderboard,
  formatCompletedAt,
  formatDuration,
  sortLeaderboard,
} from '../utils/leaderboard.js';
import { fetchDefaultLeaderboardQuizId, fetchQuizAttemptsForLeaderboard } from '../utils/quizDb.js';

const DATE_OPTIONS = [
  { value: 'all', label: 'All dates' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: 'month', label: 'This month' },
];

const ATTEMPT_OPTIONS = [
  { value: 'all', label: 'All attempts' },
  { value: 'single', label: '1 attempt only' },
  { value: 'multiple', label: '2+ attempts' },
];

function medalForPosition(position) {
  if (position === 1) return { label: 'Gold', className: 'leaderboard-medal--gold' };
  if (position === 2) return { label: 'Silver', className: 'leaderboard-medal--silver' };
  if (position === 3) return { label: 'Bronze', className: 'leaderboard-medal--bronze' };
  return null;
}

function PositionCell({ position }) {
  const medal = medalForPosition(position);
  if (medal) {
    return (
      <span className={`leaderboard-medal-inline leaderboard-medal-inline--icon ${medal.className}`}>
        <Medal size={20} aria-hidden />
        <span className="sr-only">{medal.label}, rank {position}</span>
      </span>
    );
  }
  return <span className="leaderboard-position-num">#{position}</span>;
}

function LeaderboardFilters({
  quizId,
  quizOptions,
  dateFilter,
  attemptFilter,
  loading,
  onQuizChange,
  onDateChange,
  onAttemptChange,
}) {
  return (
    <div className="leaderboard-filters" aria-label="Leaderboard filters">
      <div className="leaderboard-filter">
        <label htmlFor="lb-quiz">Quiz</label>
        <select
          id="lb-quiz"
          value={quizId}
          disabled={loading}
          onChange={event => onQuizChange(event.target.value)}
        >
          <option value="all">All quizzes</option>
          {quizOptions.map(item => (
            <option key={item.id} value={item.id}>
              {item.listLabel} — [{item.partsLabel}]
            </option>
          ))}
        </select>
      </div>
      <div className="leaderboard-filter">
        <label htmlFor="lb-date">Date</label>
        <select id="lb-date" value={dateFilter} onChange={event => onDateChange(event.target.value)}>
          {DATE_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <div className="leaderboard-filter">
        <label htmlFor="lb-attempt">Attempt</label>
        <select id="lb-attempt" value={attemptFilter} onChange={event => onAttemptChange(event.target.value)}>
          {ATTEMPT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function Leaderboard() {
  const quizOptions = useMemo(() => sortedQuizCatalog(), []);
  const catalogDefault = quizOptions[quizOptions.length - 1]?.id ?? 'quiz-1';

  const [quizId, setQuizId] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [attemptFilter, setAttemptFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rawRows, setRawRows] = useState([]);

  const load = useCallback(async (selectedQuizId) => {
    setLoading(true);
    setError(null);
    const result = await fetchQuizAttemptsForLeaderboard(selectedQuizId);
    if (!result.ok) {
      setRawRows([]);
      setError(result.reason === 'not_configured'
        ? 'Firebase is not configured. Add your keys in .env to load the leaderboard.'
        : `Could not load leaderboard (${result.code ?? 'error'}). Check Firestore rules allow read on quizAttempts.`);
      setLoading(false);
      return;
    }
    const groupByQuiz = selectedQuizId === 'all';
    setRawRows(buildLeaderboard(result.attempts, { groupByQuiz }));
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      await fetchDefaultLeaderboardQuizId(catalogDefault);
      if (!active) return;
      await load('all');
    })();
    return () => { active = false; };
  }, [catalogDefault, load]);

  const rows = useMemo(() => {
    const filtered = filterLeaderboard(rawRows, { dateFilter, attemptFilter });
    return sortLeaderboard(filtered, 'high');
  }, [rawRows, dateFilter, attemptFilter]);

  const catalog = getQuizCatalogItem(quizId);

  function handleQuizChange(nextQuizId) {
    setQuizId(nextQuizId);
    load(nextQuizId);
  }

  return (
    <>
      <div className="page-heading quiz-hub-heading">
        <div className="quiz-hub-heading__copy">
          <p className="eyebrow section-kicker">Rankings</p>
          <h1>Leaderboard</h1>
          <p className="quiz-hub-lead">
            Rankings use each person&apos;s <strong>latest</strong> score. Ties go to whoever finished faster.
            {quizId === 'all' ? (
              <> Showing <strong>all quizzes</strong> (each person is ranked per quiz).</>
            ) : (
              catalog && <> Showing <strong>{catalog.listLabel}</strong> — {catalog.partsLabel} (includes legacy Part 3 saves).</>
            )}
          </p>
        </div>
        <button type="button" className="button button-secondary" disabled={loading} onClick={() => load(quizId)}>
          <RefreshCw size={17} /> Refresh
        </button>
      </div>

      {error && (
        <p className="storage-warning" role="alert">{error}</p>
      )}

      <section className="card leaderboard-panel">
        <LeaderboardFilters
          quizId={quizId}
          quizOptions={quizOptions}
          dateFilter={dateFilter}
          attemptFilter={attemptFilter}
          loading={loading}
          onQuizChange={handleQuizChange}
          onDateChange={setDateFilter}
          onAttemptChange={setAttemptFilter}
        />

        {loading ? (
          <div className="leaderboard-body leaderboard-body--state">
            <span className="loading-spinner" aria-hidden />
            <p>Loading leaderboard…</p>
          </div>
        ) : rows.length === 0 ? (
          <div className="leaderboard-body leaderboard-body--state">
            <span className="icon-well well-violet"><Trophy size={25} /></span>
            <h2>No scores yet</h2>
            <p>Submit a quiz attempt to appear on the board for this assessment, or try another quiz filter.</p>
          </div>
        ) : (
          <>
            <div className="table-wrap leaderboard-table-wrap">
              <table className="leaderboard-table">
                <thead>
                  <tr>
                    <th scope="col" className="lb-col-center lb-col-strong">Position</th>
                    <th scope="col">Name</th>
                    <th scope="col">Dept</th>
                    {quizId === 'all' && <th scope="col">Quiz</th>}
                    <th scope="col" className="lb-col-strong">Score</th>
                    <th scope="col" className="lb-col-center">Attempt</th>
                    <th scope="col" className="lb-col-center">Completed in</th>
                    <th scope="col">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(row => (
                    <tr
                      key={`${row.name}-${row.latestAttemptId}`}
                      className={row.position <= 3 ? `leaderboard-row--${row.position}` : ''}
                    >
                      <td className="lb-col-center lb-col-strong"><PositionCell position={row.position} /></td>
                      <td><strong>{row.name}</strong></td>
                      <td>{row.department || '—'}</td>
                      {quizId === 'all' && <td>{row.quizLabel || row.quizId || '—'}</td>}
                      <td className="lb-col-strong"><span className="leaderboard-score">{row.marksObtained} / {row.totalMarks}</span></td>
                      <td className="lb-col-center">{row.attemptCount}</td>
                      <td className="lb-col-center">{formatDuration(row.durationMs)}</td>
                      <td>{formatCompletedAt(row.completedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leaderboard-foot">
              Entries with the same name are combined, showing the latest score.
            </p>
          </>
        )}
      </section>
    </>
  );
}