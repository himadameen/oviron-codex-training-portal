import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Quiz from './pages/Quiz.jsx';
import QuizHub from './pages/QuizHub.jsx';
import Results from './pages/Results.jsx';
import DemoHub from './pages/DemoHub.jsx';
import DemoPage from './pages/DemoPage.jsx';
import TopicDetails from './pages/TopicDetails.jsx';
import Topics from './pages/Topics.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import ScrollToTopButton from './components/ScrollToTopButton.jsx';
import SplashScreen from './components/SplashScreen.jsx';
import { readProgress, saveProgress } from './utils/storage.js';
import { scoreQuiz } from './utils/quizScoring.js';
import { saveQuizAttempt } from './utils/quizDb.js';
import { markSplashPlayed, shouldPlaySplash } from './utils/splashSession.js';
const pageNames = {
  '/': 'Dashboard',
  '/topics': 'Training Topics',
  '/demo': 'Demo',
  '/quiz': 'Quiz',
  '/results': 'Results',
  '/leaderboard': 'Leaderboard',
};

function resolvePage(pathname) {
  const routePath = pathname.replace(/\/+$/, '') || '/';
  if (routePath.startsWith('/topics/')) return 'Training Topics';
  if (routePath.startsWith('/quiz/')) return 'Quiz';
  if (routePath.startsWith('/results/')) return 'Results';
  if (routePath.startsWith('/demo/')) {
    if (routePath.endsWith('/shopping-cart')) return 'Shopping Cart Demo';
    return 'Demo';
  }
  return pageNames[routePath] ?? 'Page not found';
}

export default function App() {
  const [progress, setProgress] = useState(readProgress);
  const [saveFailed, setSaveFailed] = useState(false);
  const [quizDbSync, setQuizDbSync] = useState(null);
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [splashDone, setSplashDone] = useState(() => !shouldPlaySplash());
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const progressRef = useRef(progress);
  const page = resolvePage(pathname);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    setSaveFailed(!saveProgress(progress));
  }, [progress]);

  useEffect(() => {
    document.title = `${page} | Fundamentals of React JS — Part 3`;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, page]);

  function toggleTopic(topicId) {
    setProgress(previous => ({
      ...previous,
      completedTopics: previous.completedTopics.includes(topicId)
        ? previous.completedTopics.filter(id => id !== topicId)
        : [...previous.completedTopics, topicId],
    }));
  }

  function updateQuizDraft(quizId, draft) {
    setProgress(previous => ({
      ...previous,
      quizzes: {
        ...previous.quizzes,
        [quizId]: {
          ...previous.quizzes[quizId],
          draft,
        },
      },
    }));
  }

  async function submitQuiz(quizId) {
    const draft = progressRef.current.quizzes?.[quizId]?.draft;
    if (!draft || draft.quizId !== quizId) return;

    setQuizSubmitting(true);
    try {
      const submitted = {
        ...draft,
        submittedAt: new Date().toISOString(),
      };
      const summary = scoreQuiz(draft.answers, quizId, draft.questionOrder);

      const startedMs = draft.startedAt ? Date.parse(draft.startedAt) : NaN;
      const durationMs = Number.isFinite(startedMs) ? Date.now() - startedMs : null;
      const sync = await saveQuizAttempt({
        name: draft.name,
        department: draft.department,
        summary,
        quizId,
        durationMs,
      });
      setQuizDbSync(sync);
      setProgress(previous => ({
        ...previous,
        quizzes: {
          ...previous.quizzes,
          [quizId]: {
            draft: null,
            result: submitted,
          },
        },
      }));
      navigate(`/results/${quizId}`, { state: { quizDbSync: sync, fromSubmit: true } });
    } finally {
      setQuizSubmitting(false);
    }
  }

  function retakeQuiz(quizId) {
    updateQuizDraft(quizId, null);
    navigate(`/quiz/${quizId}`);
  }

  return (
    <>
      {!splashDone && (
        <SplashScreen
          onComplete={() => {
            markSplashPlayed();
            setSplashDone(true);
          }}
        />
      )}
      <div className={`app-shell${splashDone ? '' : ' app-shell--behind-splash'}`}>
      {quizSubmitting && (
        <div className="quiz-submit-overlay" role="alertdialog" aria-modal="true" aria-labelledby="quiz-submit-title" aria-busy="true">
          <div className="quiz-submit-loader card">
            <span className="loading-spinner" aria-hidden />
            <h2 id="quiz-submit-title">Submitting your quiz</h2>
            <p>Please wait while we save your answers and record your score.</p>
          </div>
        </div>
      )}
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sidebar />
      <div className="workspace">
        <Header key={pathname} page={page} />
        <main id="main-content" className="main-content" ref={mainRef} tabIndex={-1}>
          {saveFailed && <p className="storage-warning" role="status">Browser storage is unavailable. Progress won’t be saved when you close or reload this page.</p>}
          <Routes>
            <Route path="/" element={<Dashboard progress={progress} />} />
            <Route path="/topics" element={<Topics completedTopics={progress.completedTopics} />} />
            <Route path="/topics/:topicId" element={<TopicDetails completedTopics={progress.completedTopics} onToggleTopic={toggleTopic} />} />
            <Route path="/demo" element={<DemoHub />} />
            <Route path="/demo/:demoId" element={<DemoPage />} />
            <Route path="/shopping-cart" element={<Navigate to="/demo/shopping-cart" replace />} />
            <Route path="/quiz" element={<QuizHub progress={progress} />} />
            <Route path="/quiz/:quizId" element={<Quiz progress={progress} submitting={quizSubmitting} onUpdateQuiz={updateQuizDraft} onSubmit={submitQuiz} />} />
            <Route path="/results/:quizId" element={<Results progress={progress} quizDbSync={quizDbSync} onDismissQuizSync={() => setQuizDbSync(null)} onRetake={retakeQuiz} />} />
            <Route path="/results" element={<Results progress={progress} quizDbSync={quizDbSync} onDismissQuizSync={() => setQuizDbSync(null)} onRetake={retakeQuiz} />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="*" element={<section className="card empty-panel"><h1>Page not found</h1><p>This page isn’t part of the training workspace.</p><Link to="/" className="button button-primary">Back to Dashboard</Link></section>} />
          </Routes>
        </main>
        <footer className="portal-footer">
          <p className="portal-footer__credit">Developed by Himmad Ameen</p>
          <p className="portal-footer__version" aria-label="Portal version">v1.02</p>
        </footer>
        {splashDone && <ScrollToTopButton />}
      </div>
    </div>
    </>
  );
}