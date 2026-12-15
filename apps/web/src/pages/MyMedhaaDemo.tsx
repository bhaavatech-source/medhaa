// MyMedhaaDemo.tsx — a public sample of My Medhā.
//
// The real My Medhā lives inside the student games page and only means
// anything once a child has a history behind them. A visitor deciding whether
// to subscribe has no history, so pointing them at the real thing would show
// an empty "complete your first check-in" screen. This is the same idea filled
// with invented data, in the same shape it takes for a real child, so somebody
// can see what they would be getting before they pay for it.
//
// Everything on this page is fictional. It makes no network calls and needs
// no account.
import { useNavigate } from 'react-router-dom';

type Checkpoint = { key: string; label: string; date: string };

const CHECKPOINTS: Checkpoint[] = [
  { key: 'baseline', label: 'Baseline', date: '14 Dec 2025' },
  { key: '30', label: '30 days', date: '13 Jan 2026' },
  { key: '90', label: '90 days', date: '14 Mar 2026' },
  { key: '180', label: '180 days', date: '12 Jun 2026' },
  { key: '365', label: '1 year', date: '14 Dec 2026' },
];

// Labels and emoji match the learning areas used across the app. The numbers
// deliberately do not all climb: one area plateaus and recovers, another barely
// moves. A chart where everything only ever rises is not worth trusting.
type Area = { label: string; emoji: string; scores: number[]; note: string };

const AREAS: Area[] = [
  {
    label: 'Memory',
    emoji: '🧠',
    scores: [42, 51, 58, 66, 71],
    note: 'Steady growth all year. Sequences of six or more are now comfortable.',
  },
  {
    label: 'Focus & Attention',
    emoji: '🎯',
    scores: [38, 44, 47, 46, 58],
    note: 'Flat through the spring, then the strongest jump of the year after summer.',
  },
  {
    label: 'Logic & Reasoning',
    emoji: '🧩',
    scores: [55, 59, 65, 70, 76],
    note: 'Consistently the strongest area. Spatial puzzles are a clear favourite.',
  },
  {
    label: 'Maths',
    emoji: '🔢',
    scores: [48, 50, 61, 68, 74],
    note: 'Slow to start, then moved quickly once number sense clicked around March.',
  },
  {
    label: 'Languages & Reading',
    emoji: '📖',
    scores: [61, 63, 67, 69, 72],
    note: 'Already a strength at baseline, so the gains here are smaller by nature.',
  },
  {
    label: 'Feelings & Values',
    emoji: '💖',
    scores: [52, 58, 60, 64, 69],
    note: 'Gradual and even. Noticeably better at naming feelings than a year ago.',
  },
];

const INK = { a: '#6366f1', dim: '#64748b', line: '#e5e7eb', dark: '#334155' };

function Sparkline({ scores }: { scores: number[] }) {
  const w = 220;
  const h = 56;
  const pad = 6;
  const min = 30;
  const max = 85;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (scores.length - 1);
  const y = (v: number) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const points = scores.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${pad},${h - pad} ${points} ${w - pad},${h - pad}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} role="img" aria-hidden="true" style={{ display: 'block' }}>
      <polygon points={area} fill={INK.a} opacity="0.1" />
      <polyline points={points} fill="none" stroke={INK.a} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {scores.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={i === scores.length - 1 ? 4 : 2.5} fill={i === scores.length - 1 ? INK.a : '#fff'} stroke={INK.a} strokeWidth="2" />
      ))}
    </svg>
  );
}

export function MyMedhaaDemo() {
  const navigate = useNavigate();

  return (
    <div style={{ background: '#eef2f7', minHeight: '100vh', padding: '24px 16px 48px' }}>
      <div style={{ maxWidth: 940, margin: '0 auto' }}>
        <nav style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
          <button
            type="button"
            onClick={() => navigate('/subscribe')}
            style={{ padding: '8px 14px', borderRadius: 999, border: '1px solid #d1d5db', background: '#fff', color: INK.dark, fontWeight: 700, cursor: 'pointer' }}
          >
            ← Back to plans
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{ padding: '8px 14px', borderRadius: 999, border: '1px solid #d1d5db', background: '#fff', color: INK.dark, fontWeight: 700, cursor: 'pointer' }}
          >
            Home
          </button>
        </nav>

        <header style={{ marginBottom: 14 }}>
          <span style={{ display: 'block', color: INK.a, fontWeight: 900, letterSpacing: '.14em', fontSize: 12 }}>MY MEDHĀ</span>
          <h1 style={{ margin: '6px 0 4px', fontSize: 30, color: '#0f172a' }}>Aarav's journey, one year on</h1>
          <p style={{ margin: 0, color: INK.dim, fontSize: 14.5 }}>
            Five check-ins between December 2025 and December 2026.
          </p>
        </header>

        <aside
          role="note"
          style={{ background: '#fffbeb', border: '1.5px solid #fcd34d', borderRadius: 14, padding: '12px 14px', marginBottom: 20, color: '#92400e', fontSize: 13.5, lineHeight: 1.5 }}
        >
          <strong>Demonstration only.</strong> The child's name, scores and charts below are
          fictional sample data, not live Medhā results.
        </aside>

        <section style={{ background: '#fff', border: `1px solid ${INK.line}`, borderRadius: 20, padding: 18, marginBottom: 18 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: 16, color: INK.dark }}>The check-ins</h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 10 }}>
            {CHECKPOINTS.map((cp, i) => (
              <li
                key={cp.key}
                style={{
                  background: i === CHECKPOINTS.length - 1 ? '#eef2ff' : '#f8fafc',
                  border: `1px solid ${i === CHECKPOINTS.length - 1 ? '#c7d2fe' : INK.line}`,
                  borderRadius: 14,
                  padding: '10px 12px',
                }}
              >
                <strong style={{ display: 'block', color: i === CHECKPOINTS.length - 1 ? '#4338ca' : INK.dark, fontSize: 14 }}>{cp.label}</strong>
                <span style={{ color: INK.dim, fontSize: 12.5 }}>{cp.date}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 style={{ margin: '0 0 12px', fontSize: 16, color: INK.dark }}>How each area moved</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14 }}>
            {AREAS.map((area) => {
              const first = area.scores[0];
              const last = area.scores[area.scores.length - 1];
              const change = last - first;
              return (
                <article key={area.label} style={{ background: '#fff', border: `1px solid ${INK.line}`, borderRadius: 20, padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{ fontSize: 22 }} aria-hidden="true">{area.emoji}</span>
                    <strong style={{ flex: 1, color: INK.dark, fontSize: 15 }}>{area.label}</strong>
                    <span
                      style={{
                        background: '#ecfdf5',
                        color: '#047857',
                        border: '1px solid #a7f3d0',
                        borderRadius: 999,
                        padding: '3px 9px',
                        fontWeight: 800,
                        fontSize: 12.5,
                      }}
                    >
                      +{change}
                    </span>
                  </div>
                  <Sparkline scores={area.scores} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: INK.dim, fontSize: 11.5, marginTop: 2 }}>
                    <span>Baseline {first}</span>
                    <span>Now {last}</span>
                  </div>
                  <p style={{ margin: '8px 0 0', color: INK.dim, fontSize: 12.5, lineHeight: 1.5 }}>{area.note}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section style={{ background: '#fff', border: `1px solid ${INK.line}`, borderRadius: 20, padding: 18, marginTop: 18 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 16, color: INK.dark }}>What a year of check-ins showed</h2>
          <ul style={{ margin: 0, paddingLeft: 20, color: INK.dim, fontSize: 13.5, lineHeight: 1.7 }}>
            <li>Logic and reasoning stayed the strongest area throughout, and is worth leaning on.</li>
            <li>Focus sat still for about four months before moving — the kind of pause that is easy to misread as a problem without a year of points to compare.</li>
            <li>Maths changed fastest once it started, gaining 26 points from baseline.</li>
            <li>Reading was already strong, so smaller gains there mean less than they look.</li>
          </ul>
        </section>

        <p style={{ textAlign: 'center', marginTop: 24 }}>
          <button
            type="button"
            onClick={() => navigate('/subscribe')}
            style={{ padding: '13px 26px', borderRadius: 999, border: 'none', background: 'linear-gradient(90deg,#6366f1,#a855f7)', color: '#fff', fontWeight: 900, fontSize: 15, cursor: 'pointer' }}
          >
            See the plans
          </button>
        </p>

        <p style={{ textAlign: 'center', color: INK.dim, fontSize: 12.5, marginTop: 18, lineHeight: 1.6 }}>
          <strong>Important:</strong> Medhā is an educational platform designed for learning,
          practice and progress tracking. Its activities, scores and insights are based on
          recorded activity and platform methods. They are indicative learning insights, not
          medical diagnoses, clinical assessments, or standardized psychological or psychometric
          tests, and should not be used alone to make medical, psychological, educational or
          career decisions.
        </p>
      </div>
    </div>
  );
}

export default MyMedhaaDemo;
