import { type ReactNode, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Flame,
  Filter,
  Gauge,
  HeartPulse,
  Info,
  LockKeyhole,
  MoreHorizontal,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  SkipForward,
  Sparkles,
  Target,
  Utensils,
  Video,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  achievements,
  exercises,
  meals,
  muscles,
  profile,
  progressData,
  workouts,
} from '@/lib/formfit-data';
import {
  AppShell,
  Button,
  Card,
  Chip,
  EmptyState,
  PageIntro,
  ProgressBar,
  SectionTitle,
  Stat,
} from '@/components/formfit-shell';

function WorkoutVisual({ tone = '#baff45', large = false }: { tone?: string; large?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#343c43] bg-[#171c22] ${large ? 'h-[320px]' : 'h-[150px]'}`}
    >
      <div
        className="absolute -right-12 -top-16 size-48 rounded-full blur-3xl"
        style={{ background: `${tone}18` }}
      />
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: `linear-gradient(135deg, transparent 48%, ${tone} 49%, transparent 50%), linear-gradient(45deg, transparent 49%, #36414b 50%, transparent 51%)`,
          backgroundSize: '44px 44px',
        }}
      />
      <div className="absolute bottom-4 left-1/2 h-[72%] w-[29%] -translate-x-1/2 rounded-[45%_45%_24%_24%] border border-[#87939a]/45 bg-gradient-to-t from-[#2a3337] via-[#647073] to-[#bbc5bd] opacity-80" />
      <div className="absolute bottom-[55%] left-1/2 size-[22%] -translate-x-1/2 rounded-full border border-[#cad1c8]/50 bg-[#4e5a5c]" />
      <div className="absolute bottom-7 left-[30%] h-[52%] w-[11%] rotate-[11deg] rounded-full border border-[#87939a]/40 bg-[#3e494a]" />
      <div className="absolute bottom-7 right-[30%] h-[52%] w-[11%] -rotate-[11deg] rounded-full border border-[#87939a]/40 bg-[#3e494a]" />
      <span
        className="absolute bottom-3 left-4 ff-mono text-[9px] uppercase tracking-[.18em]"
        style={{ color: tone }}
      >
        Motion reference · 01
      </span>
      <span className="absolute right-4 top-4 flex items-center gap-2 ff-mono text-[9px] uppercase tracking-[.18em] text-[#8f969f]">
        <span className="size-1.5 rounded-full bg-[#baff45] ff-pulse" /> demo mode
      </span>
    </div>
  );
}

export function LandingPage() {
  const [, setLocation] = useLocation();
  return (
    <div className="ff-shell ff-noise min-h-[100dvh] overflow-hidden">
      <header className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-10">
          <span className="text-[#baff45]">
            <span className="mr-2 inline-block h-4 w-[2px] rotate-45 bg-current" />
            <span className="inline-block h-[2px] w-4 rotate-45 bg-current" />
          </span>
          <span className="ff-display text-lg font-bold">
            FORMFIT<span className="text-[#baff45]">.</span>
          </span>
          <span className="hidden ff-mono text-[9px] uppercase tracking-[.2em] text-[#67717b] md:inline">
            AI performance system
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/assessment"
            className="hidden text-xs font-bold text-[#aab1b5] hover:text-[#baff45] sm:inline"
            data-testid="link-landing-assessment"
          >
            Take assessment
          </Link>
          <Button onClick={() => setLocation('/dashboard')} data-testid="button-landing-enter">
            Enter workspace <ArrowUpRight size={15} />
          </Button>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 pb-20 pt-14 md:grid-cols-[1.02fr_.98fr] md:px-12 md:pb-28 md:pt-24">
          <div className="relative z-10 ff-reveal">
            <div className="mb-6 flex items-center gap-3">
              <span className="size-2 rounded-full bg-[#baff45]" />
              <span className="ff-mono text-[10px] uppercase tracking-[.2em] text-[#a2aaa9]">
                A coach that pays attention
              </span>
            </div>
            <h1 className="ff-display max-w-[760px] text-[58px] font-semibold leading-[.92] tracking-[-.07em] text-[#f2f3eb] md:text-[95px]">
              Train with
              <br />
              <span className="text-[#baff45]">intent.</span>
            </h1>
            <p className="mt-8 max-w-[480px] text-[15px] leading-7 text-[#8f969f]">
              FORMFIT turns your goal into the next right action — a sharper plan, better reps, and
              a steady rhythm you can keep.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button
                onClick={() => setLocation('/assessment')}
                className="px-6 py-3.5"
                data-testid="button-start-assessment"
              >
                Build my plan <ArrowRight size={16} />
              </Button>
              <Link
                href="/ai-coach"
                className="flex items-center gap-2 text-[12px] font-bold text-[#a7afb4] hover:text-[#baff45]"
                data-testid="link-see-form-coach"
              >
                <span className="grid size-8 place-items-center rounded-full border border-[#3c464d]">
                  <Play size={12} fill="currentColor" />
                </span>{' '}
                See the Form Coach
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-8 border-t border-[#293038] pt-6">
              <div>
                <div className="ff-display text-2xl font-semibold">
                  04<span className="text-[#baff45]">.</span>
                </div>
                <div className="ff-mono mt-1 text-[9px] uppercase tracking-[.15em] text-[#69737b]">
                  training modes
                </div>
              </div>
              <div>
                <div className="ff-display text-2xl font-semibold">
                  01<span className="text-[#baff45]">.</span>
                </div>
                <div className="ff-mono mt-1 text-[9px] uppercase tracking-[.15em] text-[#69737b]">
                  clear next step
                </div>
              </div>
              <div>
                <div className="ff-display text-2xl font-semibold">
                  24<span className="text-[#baff45]">/</span>7
                </div>
                <div className="ff-mono mt-1 text-[9px] uppercase tracking-[.15em] text-[#69737b]">
                  context aware
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[620px] ff-reveal ff-delay-2">
            <div className="absolute -inset-10 rounded-full bg-[#baff45]/5 blur-3xl" />
            <div className="relative rounded-[32px] border border-[#343d43] bg-[#141920] p-3 shadow-2xl shadow-black/30">
              <div className="ff-grid relative overflow-hidden rounded-[24px] border border-[#2c353a] bg-[#1a2025] p-5">
                <div className="flex items-center justify-between border-b border-[#354047] pb-4">
                  <span className="ff-mono text-[9px] uppercase tracking-[.18em] text-[#8f969f]">
                    Today / 06:40
                  </span>
                  <span className="flex items-center gap-2 text-[10px] font-bold text-[#baff45]">
                    <span className="size-1.5 rounded-full bg-[#baff45]" /> live plan
                  </span>
                </div>
                <div className="py-5">
                  <div className="ff-mono text-[9px] uppercase tracking-[.2em] text-[#7f8a8f]">
                    recommended session
                  </div>
                  <div className="mt-2 ff-display text-[34px] font-semibold leading-none">
                    Lower power
                  </div>
                  <div className="mt-2 text-xs text-[#879197]">
                    Quads · glutes · calves <span className="mx-2 text-[#4b555c]">/</span> 62 min
                  </div>
                </div>
                <WorkoutVisual tone="#baff45" large />
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-[#222a2d] p-3">
                    <div className="ff-mono text-[9px] text-[#78848a]">VOLUME</div>
                    <div className="mt-1 text-sm font-bold">8.4k kg</div>
                  </div>
                  <div className="rounded-xl bg-[#222a2d] p-3">
                    <div className="ff-mono text-[9px] text-[#78848a]">EFFORT</div>
                    <div className="mt-1 text-sm font-bold">RPE 7–8</div>
                  </div>
                  <div className="rounded-xl bg-[#222a2d] p-3">
                    <div className="ff-mono text-[9px] text-[#78848a]">NEXT</div>
                    <div className="mt-1 text-sm font-bold text-[#baff45]">Now</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-7 -left-6 hidden w-[215px] rounded-2xl border border-[#39454b] bg-[#1c2429]/90 p-4 backdrop-blur-xl md:block">
              <div className="flex items-center gap-2 text-[#baff45]">
                <Sparkles size={14} />
                <span className="ff-mono text-[9px] uppercase tracking-[.16em]">coach note</span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-[#bbc3c1]">
                “Keep today’s first set crisp. Save your push for the final two.”
              </p>
            </div>
          </div>
        </section>
        <section className="border-y border-[#242a31] bg-[#0d1015]">
          <div className="mx-auto grid max-w-[1400px] gap-px bg-[#242a31] md:grid-cols-3">
            <div className="bg-[#0d1015] p-7 md:p-10">
              <div className="ff-mono text-[10px] text-[#baff45]">01 / PLAN</div>
              <h2 className="ff-display mt-14 text-2xl font-semibold">
                Less deciding.
                <br />
                More doing.
              </h2>
              <p className="mt-4 text-xs leading-6 text-[#7f898f]">
                A week that adapts to your energy, schedule, and actual training history.
              </p>
            </div>
            <div className="bg-[#0d1015] p-7 md:p-10">
              <div className="ff-mono text-[10px] text-[#7fe7d6]">02 / LEARN</div>
              <h2 className="ff-display mt-14 text-2xl font-semibold">
                Know the
                <br />
                rep you’re in.
              </h2>
              <p className="mt-4 text-xs leading-6 text-[#7f898f]">
                Clear exercise cues and an AI Form Coach that makes technique visible.
              </p>
            </div>
            <div className="bg-[#0d1015] p-7 md:p-10">
              <div className="ff-mono text-[10px] text-[#f5b35e]">03 / SEE</div>
              <h2 className="ff-display mt-14 text-2xl font-semibold">
                Proof that
                <br />
                compounds.
              </h2>
              <p className="mt-4 text-xs leading-6 text-[#7f898f]">
                Progress that feels close enough to act on, not a spreadsheet to maintain.
              </p>
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1400px] gap-10 px-6 py-20 md:grid-cols-[.7fr_1.3fr] md:px-12 md:py-28">
          <div>
            <div className="ff-mono text-[10px] uppercase tracking-[.2em] text-[#baff45]">
              A different kind of feedback
            </div>
            <h2 className="ff-display mt-5 text-4xl font-semibold leading-none md:text-6xl">
              Make every
              <br />
              <span className="text-[#7fe7d6]">rep count.</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="p-6">
              <div className="mb-10 flex justify-between">
                <Gauge size={20} className="text-[#baff45]" />
                <span className="ff-mono text-[9px] text-[#68747c]">FORM / 03</span>
              </div>
              <h3 className="font-bold">A coach in your corner</h3>
              <p className="mt-2 text-xs leading-5 text-[#818b91]">
                Learn the positions, tempo, and intent behind a better rep.
              </p>
            </Card>
            <Card className="p-6">
              <div className="mb-10 flex justify-between">
                <Target size={20} className="text-[#7fe7d6]" />
                <span className="ff-mono text-[9px] text-[#68747c]">PLAN / 05</span>
              </div>
              <h3 className="font-bold">Built around your life</h3>
              <p className="mt-2 text-xs leading-5 text-[#818b91]">
                Five sessions, sixty minutes, no guesswork between them.
              </p>
            </Card>
            <Card className="p-6 sm:col-span-2">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-[#f5b35e]">
                    <HeartPulse size={18} />
                    <span className="ff-mono text-[9px] uppercase tracking-[.16em]">
                      progress / visible
                    </span>
                  </div>
                  <h3 className="font-bold">A rhythm worth keeping</h3>
                  <p className="mt-2 text-xs leading-5 text-[#818b91]">
                    12 training days in a row. 17.8% more volume this block. Momentum has a shape.
                  </p>
                </div>
                <div className="flex h-14 items-end gap-1.5">
                  {[28, 34, 31, 44, 42, 57, 51, 70, 62, 76, 80, 92].map((h, i) => (
                    <span
                      key={i}
                      className="w-2 rounded-t-sm bg-[#baff45]"
                      style={{ height: `${h}%`, opacity: 0.35 + i / 20 }}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>
        <footer className="border-t border-[#242a31] px-6 py-7 md:px-12">
          <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-3 text-[10px] text-[#68737b] sm:flex-row">
            <span>FORMFIT AI / 2025</span>
            <span className="ff-mono">Designed for the work between the milestones.</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function DashboardPage() {
  const [started, setStarted] = useState(false);
  return (
    <AppShell>
      <PageIntro
        eyebrow="Thursday · 14 August"
        title={`Good morning, ${profile.firstName}.`}
        description="You have one focused session today. Keep the signal high and the noise low."
        action={
          <Link
            href="/workouts/lower-power"
            className="ff-button inline-flex items-center gap-2 rounded-xl bg-[#baff45] px-4 py-3 text-xs font-extrabold text-[#111319]"
            data-testid="link-dashboard-start"
          >
            {started ? 'Session open' : 'Start lower power'} <ArrowUpRight size={15} />
          </Link>
        }
      />
      <div className="grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
        <Card className="relative overflow-hidden p-5 md:p-7">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_80%_20%,rgba(186,255,69,.12),transparent_62%)]" />
          <div className="relative">
            <div className="flex items-start justify-between">
              <div>
                <Chip tone="lime">Next up · 01</Chip>
                <h2 className="ff-display mt-5 text-[34px] font-semibold leading-none">
                  Lower power
                </h2>
                <p className="mt-3 text-sm text-[#8a959b]">
                  Quads · glutes · calves <span className="mx-2 text-[#445059]">/</span> 62 min
                </p>
              </div>
              <button
                className="rounded-lg p-2 text-[#727e86] hover:text-white"
                aria-label="Workout options"
                data-testid="button-workout-options"
              >
                <MoreHorizontal size={18} />
              </button>
            </div>
            <div className="my-7 grid grid-cols-3 gap-2 border-y border-[#2b3339] py-4">
              <div>
                <span className="ff-mono text-[9px] text-[#6f7b82]">VOLUME</span>
                <div className="mt-1 text-sm font-bold">8.4k kg</div>
              </div>
              <div>
                <span className="ff-mono text-[9px] text-[#6f7b82]">TARGET</span>
                <div className="mt-1 text-sm font-bold">RPE 7–8</div>
              </div>
              <div>
                <span className="ff-mono text-[9px] text-[#6f7b82]">READINESS</span>
                <div className="mt-1 text-sm font-bold text-[#baff45]">High</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/workouts/lower-power"
                className="ff-button inline-flex items-center gap-2 rounded-xl bg-[#baff45] px-5 py-3 text-xs font-extrabold text-[#111319]"
                data-testid="link-open-session"
              >
                <Play size={14} fill="currentColor" />{' '}
                {started ? 'Continue session' : 'Open session'}
              </Link>
              <button
                onClick={() => setStarted(true)}
                className="ff-button rounded-xl border border-[#303940] px-4 py-3 text-xs font-bold text-[#9da7ad] hover:text-white"
                data-testid="button-mark-ready"
              >
                {started ? 'Ready to train' : 'Mark as ready'}
              </button>
            </div>
          </div>
        </Card>
        <Card className="p-5 md:p-7">
          <SectionTitle
            action={<span className="ff-mono text-[9px] text-[#6f7b82]">THIS WEEK</span>}
          >
            Your rhythm
          </SectionTitle>
          <div className="flex items-end gap-2 pb-4 pt-5">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={`${day}-${i}`} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={`flex h-28 w-full items-end justify-center rounded-lg bg-[#1b2127] p-1.5 ${i === 3 ? 'ring-1 ring-[#baff45]/40' : ''}`}
                >
                  <div
                    className={`w-full rounded-md ${i < 2 ? 'bg-[#7fe7d6]' : i === 2 ? 'bg-[#f5b35e]/70' : i === 3 ? 'bg-[#baff45]' : 'bg-[#3a4249]'}`}
                    style={{ height: `${[73, 88, 45, 65, 22, 12, 8][i]}%` }}
                  />
                </div>
                <span
                  className={`ff-mono text-[9px] ${i === 3 ? 'text-[#baff45]' : 'text-[#707b84]'}`}
                >
                  {day}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[#2c343a] pt-4">
            <span className="text-xs text-[#858f95]">12 day training streak</span>
            <span className="ff-mono text-[11px] font-bold text-[#baff45]">04 / 05</span>
          </div>
        </Card>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <Card className="p-5">
          <Stat label="Weekly volume" value="24.6k kg" delta="+11.4% vs last week" />
          <div className="mt-5">
            <ProgressBar value={74} />
          </div>
        </Card>
        <Card className="p-5">
          <Stat label="Protein today" value="123 / 158 g" delta="35 g to target" accent="#7fe7d6" />
          <div className="mt-5">
            <ProgressBar value={78} color="#7fe7d6" />
          </div>
        </Card>
        <Card className="p-5">
          <Stat label="Readiness" value="84 / 100" delta="Good to push today" accent="#f5b35e" />
          <div className="mt-5">
            <ProgressBar value={84} color="#f5b35e" />
          </div>
        </Card>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_.8fr]">
        <div>
          <SectionTitle
            action={
              <Link
                href="/workouts"
                className="flex items-center gap-1 text-[11px] font-bold text-[#baff45]"
                data-testid="link-dashboard-all-workouts"
              >
                View week <ArrowRight size={13} />
              </Link>
            }
          >
            The week, at a glance
          </SectionTitle>
          <div className="grid gap-2">
            {workouts.slice(0, 4).map((workout) => (
              <WorkoutRow key={workout.id} workout={workout} />
            ))}
          </div>
        </div>
        <div>
          <SectionTitle
            action={
              <Link
                href="/progress"
                className="text-[11px] font-bold text-[#baff45]"
                data-testid="link-dashboard-progress"
              >
                Open progress
              </Link>
            }
          >
            Coach signal
          </SectionTitle>
          <Card className="p-5">
            <div className="flex gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#baff45]/10 text-[#baff45]">
                <Sparkles size={17} />
              </div>
              <div>
                <p className="text-sm font-bold leading-5">
                  Your lower-body volume is climbing cleanly.
                </p>
                <p className="mt-2 text-xs leading-5 text-[#889298]">
                  Keep today’s tempo controlled. The goal is quality tension, not a heroic first
                  set.
                </p>
                <Link
                  href="/ai-coach"
                  className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold text-[#baff45]"
                  data-testid="link-dashboard-coach"
                >
                  Review form cues <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function WorkoutRow({ workout }: { workout: (typeof workouts)[number] }) {
  return (
    <Link
      href={`/workouts/${workout.id}`}
      className="ff-card flex items-center gap-4 rounded-xl p-3.5 hover:bg-[#1a2027]"
      data-testid={`card-workout-${workout.id}`}
    >
      <div className="ff-mono w-8 text-[10px] font-bold" style={{ color: workout.color }}>
        {workout.day}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-bold">{workout.title}</div>
        <div className="mt-1 truncate text-[11px] text-[#7f8a91]">{workout.focus}</div>
      </div>
      <div className="hidden text-right sm:block">
        <div className="ff-mono text-[10px] text-[#a0a9ae]">{workout.duration}</div>
        <div className="mt-1 text-[10px] text-[#69747b]">{workout.volume}</div>
      </div>
      <span
        className={`size-2 rounded-full ${workout.status === 'complete' ? 'bg-[#7fe7d6]' : workout.status === 'next' ? 'bg-[#baff45]' : 'bg-[#424a51]'}`}
      />
      <ArrowUpRight size={15} className="text-[#68737b]" />
    </Link>
  );
}

function AssessmentPage() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const steps = [
    {
      label: 'Goal',
      title: 'What are you training for?',
      options: ['Build lean muscle', 'Get stronger', 'Move better', 'Improve conditioning'],
    },
    {
      label: 'Rhythm',
      title: 'How often can you show up?',
      options: ['2–3 days / week', '4 days / week', '5 days / week', '6+ days / week'],
    },
    {
      label: 'Context',
      title: 'Tell us how you like to train.',
      options: ['Commercial gym', 'Home setup', 'A bit of both', 'Outdoor / bodyweight'],
    },
    {
      label: 'Fuel',
      title: 'What should your plan account for?',
      options: ['High-protein · non-vegetarian', 'Vegetarian', 'Vegan', 'Flexible'],
    },
  ];
  const current = steps[step - 1];
  return (
    <div className="ff-shell ff-noise min-h-[100dvh]">
      <header className="flex items-center justify-between border-b border-[#242a31] px-6 py-5 md:px-10">
        <LogoWithBack />
        <span className="ff-mono text-[9px] uppercase tracking-[.2em] text-[#69747b]">
          Setup / 0{step} of 04
        </span>
      </header>
      <main className="mx-auto grid max-w-[1050px] gap-10 px-6 py-12 md:grid-cols-[.7fr_1.3fr] md:px-10 md:py-24">
        <div>
          <div className="ff-mono text-[10px] uppercase tracking-[.2em] text-[#baff45]">
            Your baseline
          </div>
          <h1 className="ff-display mt-5 text-4xl font-semibold leading-[.98] md:text-6xl">
            A plan that
            <br />
            <span className="text-[#baff45]">knows you.</span>
          </h1>
          <p className="mt-6 max-w-[340px] text-sm leading-6 text-[#8b969c]">
            Four quick signals are enough to shape your first week. You can tune the details any
            time.
          </p>
          <div className="mt-14 space-y-4">
            {steps.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-center gap-3 text-xs ${i + 1 === step ? 'text-[#eef0e6]' : i + 1 < step ? 'text-[#baff45]' : 'text-[#606b74]'}`}
              >
                <span
                  className={`grid size-7 place-items-center rounded-full border ff-mono text-[10px] ${i + 1 === step ? 'border-[#baff45] bg-[#baff45] text-[#111319]' : 'border-[#303940]'}`}
                >
                  {i + 1 < step ? <Check size={13} /> : `0${i + 1}`}
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
        <Card className="min-h-[490px] p-6 md:p-10">
          {done ? (
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
              <div className="grid size-16 place-items-center rounded-2xl bg-[#baff45] text-[#111319]">
                <Check size={30} />
              </div>
              <div className="ff-mono mt-7 text-[10px] uppercase tracking-[.2em] text-[#baff45]">
                Baseline locked
              </div>
              <h2 className="ff-display mt-3 text-3xl font-semibold">Your first week is ready.</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#89939a]">
                We’ll start with five 60-minute sessions built for lean muscle and consistent
                progress.
              </p>
              <Link
                href="/dashboard"
                className="ff-button mt-8 inline-flex items-center gap-2 rounded-xl bg-[#baff45] px-5 py-3 text-xs font-extrabold text-[#111319]"
                data-testid="link-assessment-dashboard"
              >
                See my workspace <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between">
                <div>
                  <Chip tone="lime">0{step} / 04</Chip>
                  <h2 className="ff-display mt-6 text-3xl font-semibold leading-tight">
                    {current.title}
                  </h2>
                </div>
                <span className="ff-mono text-[10px] text-[#6d7880]">{current.label}</span>
              </div>
              <div className="mt-10 grid gap-3">
                {current.options.map((option, i) => (
                  <button
                    key={option}
                    onClick={() => (step < 4 ? setStep(step + 1) : setDone(true))}
                    className={`ff-button group flex items-center justify-between rounded-xl border border-[#303941] bg-[#171c22] px-4 py-4 text-left text-sm font-bold hover:border-[#baff45]/70 hover:bg-[#1d2527]`}
                    data-testid={`button-assessment-option-${i}`}
                  >
                    <span>{option}</span>
                    <ArrowRight
                      size={16}
                      className="text-[#66727a] transition-transform group-hover:translate-x-1 group-hover:text-[#baff45]"
                    />
                  </button>
                ))}
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-[#2a3238] pt-5">
                {step > 1 ? (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="flex items-center gap-1 text-xs font-bold text-[#8d989e]"
                    data-testid="button-assessment-back"
                  >
                    <ChevronLeft size={15} /> Back
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </>
          )}
        </Card>
      </main>
    </div>
  );
}

function LogoWithBack() {
  return (
    <Link href="/" className="flex items-center gap-3" data-testid="link-assessment-brand">
      <span className="grid size-8 place-items-center rounded-[10px] bg-[#baff45] text-[#111319]">
        <span className="h-[2px] w-4 rotate-45 bg-current" />
      </span>
      <span className="ff-display text-[17px] font-bold">
        FORMFIT<span className="text-[#baff45]">.</span>
      </span>
    </Link>
  );
}

function MyPlanPage() {
  const [selected, setSelected] = useState(3);
  const selectedWorkout = workouts[selected];
  return (
    <AppShell>
      <PageIntro
        eyebrow="Cycle 04 · Week 03"
        title="Your plan, in motion."
        description="Five intentional sessions. One day of recovery between hard signals. The shape of your week is a performance tool."
        action={
          <Button variant="secondary" data-testid="button-plan-adjust">
            <SlidersButton /> Adjust plan
          </Button>
        }
      />
      <div className="mb-7 grid grid-cols-7 gap-1.5 md:gap-3">
        {workouts.map((workout, i) => (
          <button
            key={workout.id}
            onClick={() => setSelected(i)}
            className={`rounded-xl border p-2 text-center transition-colors md:p-3 ${selected === i ? 'border-[#baff45]/60 bg-[#baff45]/10' : 'border-[#2b333a] bg-[#161b21] hover:border-[#46525b]'}`}
            data-testid={`button-plan-day-${workout.day}`}
          >
            <div className="ff-mono text-[8px] text-[#69747b] md:text-[10px]">{workout.day}</div>
            <div
              className={`mx-auto my-3 size-2 rounded-full md:size-2.5 ${workout.status === 'complete' ? 'bg-[#7fe7d6]' : workout.status === 'next' ? 'bg-[#baff45]' : workout.status === 'rest' ? 'bg-[#f5b35e]' : 'bg-[#46505a]'}`}
            />
            <div className="hidden truncate text-[10px] font-bold md:block">{workout.title}</div>
            <div className="mt-1 hidden text-[9px] text-[#75818a] md:block">{workout.status}</div>
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <Card className="p-5 md:p-8">
          <div className="flex flex-col justify-between gap-5 border-b border-[#2b333a] pb-6 sm:flex-row sm:items-start">
            <div>
              <Chip tone={selectedWorkout.status === 'next' ? 'lime' : 'cyan'}>
                {selectedWorkout.status}
              </Chip>
              <h2 className="ff-display mt-4 text-3xl font-semibold">{selectedWorkout.title}</h2>
              <p className="mt-2 text-sm text-[#858f95]">{selectedWorkout.focus}</p>
            </div>
            <div className="text-left sm:text-right">
              <div className="ff-mono text-[10px] text-[#68737b]">{selectedWorkout.duration}</div>
              <div className="mt-2 text-sm font-bold">{selectedWorkout.volume}</div>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {[
              'Front squat',
              'Romanian deadlift',
              'Bulgarian split squat',
              'Standing calf raise',
            ].map((name, i) => (
              <div key={name} className="flex items-center gap-4 rounded-xl bg-[#171c22] p-3.5">
                <span className="ff-mono w-5 text-[10px] text-[#6b7780]">0{i + 1}</span>
                <div className="flex-1">
                  <div className="text-sm font-bold">{name}</div>
                  <div className="mt-1 text-[11px] text-[#7f8b91]">
                    {
                      [
                        '4 sets · 5–7 reps',
                        '3 sets · 8–10 reps',
                        '3 sets · 8 / side',
                        '4 sets · 12–15 reps',
                      ][i]
                    }
                  </div>
                </div>
                <span className="hidden ff-mono text-[10px] text-[#baff45] sm:block">
                  {['Strength', 'Posterior chain', 'Unilateral', 'Accessory'][i]}
                </span>
                <ChevronDown size={15} className="text-[#606c74]" />
              </div>
            ))}
          </div>
          <Link
            href={`/workouts/${selectedWorkout.id}`}
            className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-[#baff45]"
            data-testid="link-plan-open-workout"
          >
            Open full session <ArrowRight size={14} />
          </Link>
        </Card>
        <div className="space-y-5">
          <Card className="p-6">
            <SectionTitle>Plan logic</SectionTitle>
            <div className="space-y-4 text-xs leading-5 text-[#899399]">
              <div className="flex gap-3">
                <span className="ff-mono text-[#baff45]">A</span>
                <span>Heavy lower-body work lands after a full recovery window.</span>
              </div>
              <div className="flex gap-3">
                <span className="ff-mono text-[#7fe7d6]">B</span>
                <span>Two upper sessions keep weekly muscle stimulus even.</span>
              </div>
              <div className="flex gap-3">
                <span className="ff-mono text-[#f5b35e]">C</span>
                <span>Engine room stays short so it supports, not steals from, growth.</span>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <SectionTitle
              action={
                <Link href="/assessment" className="text-[#baff45]" data-testid="link-reassess">
                  <Pencil size={14} />
                </Link>
              }
            >
              Your brief
            </SectionTitle>
            <div className="flex flex-wrap gap-2">
              <Chip tone="lime">Lean muscle</Chip>
              <Chip>5 days</Chip>
              <Chip>60 minutes</Chip>
              <Chip tone="cyan">Intermediate</Chip>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function SlidersButton() {
  return <SlidersHorizontal size={15} />;
}

function WorkoutsPage() {
  const [filter, setFilter] = useState('All');
  const filtered =
    filter === 'All'
      ? workouts
      : workouts.filter((workout) => workout.status === filter.toLowerCase());
  return (
    <AppShell>
      <PageIntro
        eyebrow="Training floor"
        title="Workouts that move you."
        description="Every session has a purpose. Pick up where the plan left off or choose the signal your body needs today."
        action={
          <Button data-testid="button-create-workout">
            <Plus size={15} /> Custom session
          </Button>
        }
      />
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Next', 'Complete', 'Rest'].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`ff-button shrink-0 rounded-lg border px-3 py-2 text-[11px] font-bold ${filter === item ? 'border-[#baff45] bg-[#baff45] text-[#111319]' : 'border-[#30383f] text-[#8e999f] hover:text-white'}`}
            data-testid={`button-filter-${item.toLowerCase()}`}
          >
            {item}
          </button>
        ))}
        <span className="ml-auto hidden items-center gap-2 text-[10px] text-[#6f7a81] sm:flex">
          <Filter size={14} /> {filtered.length} sessions
        </span>
      </div>
      <div className="grid gap-3">
        {filtered.map((workout, i) => (
          <Link
            href={`/workouts/${workout.id}`}
            key={workout.id}
            className={`ff-card group grid items-center gap-4 rounded-2xl p-4 md:grid-cols-[72px_1fr_170px_120px_30px] ${i === 0 && filter === 'All' ? 'border-[#baff45]/35' : ''}`}
            data-testid={`card-workouts-list-${workout.id}`}
          >
            <div className="ff-mono text-[12px] font-bold" style={{ color: workout.color }}>
              {workout.day}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold">{workout.title}</span>
                {workout.status === 'next' && <Chip tone="lime">Up next</Chip>}
              </div>
              <div className="mt-1 text-xs text-[#7c878e]">{workout.focus}</div>
            </div>
            <div className="hidden text-xs text-[#9ca5aa] md:block">
              <Clock3 size={13} className="mr-2 inline text-[#657078]" />
              {workout.duration}
            </div>
            <div className="hidden text-right text-xs text-[#9ca5aa] md:block">
              {workout.volume}
            </div>
            <ArrowUpRight
              size={17}
              className="ml-auto text-[#67727b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#baff45]"
            />
          </Link>
        ))}
      </div>
    </AppShell>
  );
}

function WorkoutDetailPage() {
  const { id } = useParams<{ id: string }>();
  const workout = workouts.find((item) => item.id === id) ?? workouts[1];
  const [completed, setCompleted] = useState<number[]>([]);
  const [effort, setEffort] = useState<number | null>(null);
  const sets = [
    'Front squat · 60 kg',
    'Front squat · 60 kg',
    'Front squat · 62.5 kg',
    'Front squat · 62.5 kg',
    'Romanian deadlift · 28 kg',
  ];
  return (
    <AppShell>
      <div className="mb-7 flex items-center gap-3 text-[11px] text-[#69747b]">
        <Link href="/workouts" className="hover:text-white" data-testid="link-back-workouts">
          <ChevronLeft size={15} className="inline" /> Workouts
        </Link>
        <span>/</span>
        <span>{workout.title}</span>
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div>
          <Card className="overflow-hidden p-2">
            <WorkoutVisual large tone={workout.color} />
            <div className="flex flex-col justify-between gap-5 p-4 md:flex-row md:items-center md:p-6">
              <div>
                <Chip tone="lime">Live session</Chip>
                <h1 className="ff-display mt-3 text-3xl font-semibold">{workout.title}</h1>
                <p className="mt-2 text-xs text-[#859098]">
                  {workout.focus} <span className="mx-2 text-[#424b52]">/</span> 62 min target
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" data-testid="button-pause-workout">
                  <Pause size={14} /> Pause
                </Button>
                <Button
                  data-testid="button-finish-workout"
                  onClick={() => setCompleted(sets.map((_, i) => i))}
                >
                  <Check size={14} /> Finish
                </Button>
              </div>
            </div>
          </Card>
          <div className="mt-5">
            <SectionTitle
              action={
                <span className="ff-mono text-[10px] text-[#6b7780]">
                  {completed.length} / {sets.length} done
                </span>
              }
            >
              Session sets
            </SectionTitle>
            <div className="space-y-2">
              {sets.map((set, i) => (
                <button
                  key={`${set}-${i}`}
                  onClick={() =>
                    setCompleted((prev) =>
                      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
                    )
                  }
                  className={`ff-card flex w-full items-center gap-4 rounded-xl p-4 text-left ${completed.includes(i) ? 'border-[#baff45]/40 bg-[#baff45]/5' : 'hover:bg-[#1b2127]'}`}
                  data-testid={`button-complete-set-${i}`}
                >
                  <span
                    className={`grid size-7 place-items-center rounded-full border ${completed.includes(i) ? 'border-[#baff45] bg-[#baff45] text-[#111319]' : 'border-[#3c464d] text-[#5e6a72]'}`}
                  >
                    {completed.includes(i) ? (
                      <Check size={14} />
                    ) : (
                      <span className="ff-mono text-[10px]">0{i + 1}</span>
                    )}
                  </span>
                  <span
                    className={`flex-1 text-sm font-bold ${completed.includes(i) ? 'text-[#aeb9b0] line-through' : ''}`}
                  >
                    {set}
                  </span>
                  <span className="ff-mono text-[10px] text-[#78848b]">
                    {i < 4 ? '5–7 reps' : '8–10 reps'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <Card className="p-5">
            <SectionTitle>Effort check-in</SectionTitle>
            <p className="text-xs leading-5 text-[#879298]">
              How did that first block feel? This tunes your next session.
            </p>
            <div className="mt-5 grid grid-cols-5 gap-2">
              {[5, 6, 7, 8, 9].map((item) => (
                <button
                  key={item}
                  onClick={() => setEffort(item)}
                  className={`rounded-lg border py-3 ff-mono text-[11px] font-bold ${effort === item ? 'border-[#baff45] bg-[#baff45] text-[#111319]' : 'border-[#303940] text-[#89949a] hover:border-[#78858d]'}`}
                  data-testid={`button-effort-${item}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-3 flex justify-between ff-mono text-[9px] uppercase tracking-[.12em] text-[#68737b]">
              <span>Could do more</span>
              <span>Max output</span>
            </div>
          </Card>
          <Card className="p-5">
            <SectionTitle action={<Sparkles size={15} className="text-[#baff45]" />}>
              Coach cues
            </SectionTitle>
            <div className="space-y-3">
              <div className="rounded-xl bg-[#1a2126] p-3 text-xs leading-5 text-[#aab3b4]">
                <span className="font-bold text-[#baff45]">Next set:</span> elbows high before you
                descend. Your depth is ready; keep your brace.
              </div>
              <Link
                href="/ai-coach"
                className="flex items-center justify-between rounded-xl border border-[#303940] p-3 text-xs font-bold text-[#dce2da] hover:border-[#baff45]/50"
                data-testid="link-workout-form-coach"
              >
                Open Form Coach <ArrowRight size={14} className="text-[#baff45]" />
              </Link>
            </div>
          </Card>
          <Card className="p-5">
            <SectionTitle>Session summary</SectionTitle>
            <div className="grid grid-cols-2 gap-y-4">
              <Stat label="Sets" value={`${completed.length} / 5`} />
              <Stat label="Volume" value="1.9k kg" accent="#7fe7d6" />
              <Stat label="Tempo" value="3–1–1" accent="#f5b35e" />
              <Stat label="Focus" value="Legs" />
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function ExerciseLibraryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const filtered = useMemo(
    () =>
      exercises.filter(
        (exercise) =>
          (category === 'All' || exercise.category === category) &&
          `${exercise.name} ${exercise.muscle}`.toLowerCase().includes(query.toLowerCase())
      ),
    [category, query]
  );
  return (
    <AppShell>
      <PageIntro
        eyebrow="Knowledge base · 128 movements"
        title="Exercise library."
        description="The why, the how, and the one cue that changes the rep. Search by movement, muscle, or equipment."
        action={
          <Link
            href="/ai-coach"
            className="ff-button inline-flex items-center gap-2 rounded-xl border border-[#303940] px-4 py-2.5 text-xs font-bold text-[#dce2da]"
            data-testid="link-library-coach"
          >
            <ScanIcon /> Ask Form Coach
          </Link>
        }
      />
      <div className="mb-7 flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-xl border border-[#303940] bg-[#171c22] px-4 py-3">
          <Search size={16} className="text-[#738089]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search movements, muscles, equipment..."
            className="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#657078]"
            data-testid="input-exercise-search"
          />
        </label>
        <div className="flex gap-2 overflow-x-auto">
          {['All', 'Strength', 'Hypertrophy', 'Prehab'].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-xl border px-3 py-2 text-[11px] font-bold ${category === item ? 'border-[#baff45] bg-[#baff45] text-[#111319]' : 'border-[#303940] text-[#889399]'}`}
              data-testid={`button-library-filter-${item.toLowerCase()}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No movement found"
          description="Try a muscle group, equipment type, or a shorter search phrase."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              data-testid="button-clear-library"
            >
              Clear filters
            </Button>
          }
        />
      )}
    </AppShell>
  );
}

function ScanIcon() {
  return <Video size={15} />;
}

function ExerciseCard({ exercise }: { exercise: (typeof exercises)[number] }) {
  const tone =
    exercise.imageTone === 'cyan'
      ? '#7fe7d6'
      : exercise.imageTone === 'orange'
        ? '#f5b35e'
        : exercise.imageTone === 'violet'
          ? '#93a8ff'
          : '#baff45';
  return (
    <Link
      href={`/exercise/${exercise.id}`}
      className="ff-card group overflow-hidden rounded-2xl"
      data-testid={`card-exercise-${exercise.id}`}
    >
      <WorkoutVisual tone={tone} />
      <div className="p-4">
        <div className="flex items-center justify-between">
          <Chip tone={exercise.category === 'Prehab' ? 'cyan' : 'default'}>
            {exercise.category}
          </Chip>
          <span className="ff-mono text-[9px] text-[#6f7a82]">{exercise.duration}</span>
        </div>
        <h3 className="mt-4 text-sm font-extrabold">{exercise.name}</h3>
        <div className="mt-2 flex items-center justify-between text-[11px] text-[#7f8a91]">
          <span>
            {exercise.muscle} · {exercise.equipment}
          </span>
          <ArrowUpRight
            size={15}
            className="text-[#69757c] transition-colors group-hover:text-[#baff45]"
          />
        </div>
      </div>
    </Link>
  );
}

function ExerciseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const exercise = exercises.find((item) => item.id === id) ?? exercises[0];
  const [saved, setSaved] = useState(false);
  return (
    <AppShell>
      <div className="mb-7 flex items-center gap-3 text-[11px] text-[#69747b]">
        <Link href="/exercise-library" className="hover:text-white" data-testid="link-back-library">
          <ChevronLeft size={15} className="inline" /> Library
        </Link>
        <span>/</span>
        <span>{exercise.name}</span>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <Card className="overflow-hidden p-2">
            <WorkoutVisual large tone={exercise.imageTone === 'cyan' ? '#7fe7d6' : '#baff45'} />
            <div className="p-4 md:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="lime">{exercise.category}</Chip>
                <Chip>{exercise.level}</Chip>
                <Chip>{exercise.equipment}</Chip>
              </div>
              <h1 className="ff-display mt-5 text-4xl font-semibold">{exercise.name}</h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[#919ca1]">
                {exercise.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/workouts/lower-power"
                  className="ff-button inline-flex items-center gap-2 rounded-xl bg-[#baff45] px-4 py-3 text-xs font-extrabold text-[#111319]"
                  data-testid="link-add-exercise-workout"
                >
                  <Plus size={15} /> Add to workout
                </Link>
                <Button
                  variant="secondary"
                  onClick={() => setSaved(!saved)}
                  data-testid="button-save-exercise"
                >
                  {saved ? <Check size={15} className="text-[#baff45]" /> : <Plus size={15} />}{' '}
                  {saved ? 'Saved to collection' : 'Save movement'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
        <div className="space-y-5">
          <Card className="p-6">
            <SectionTitle>One cue to keep</SectionTitle>
            <div className="rounded-xl border border-[#baff45]/20 bg-[#baff45]/5 p-5">
              <div className="mb-3 text-[#baff45]">
                <Sparkles size={18} />
              </div>
              <p className="ff-display text-xl font-medium leading-tight">“{exercise.cue}”</p>
              <div className="mt-4 ff-mono text-[9px] uppercase tracking-[.16em] text-[#78858d]">
                Formfit cue / primary
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <SectionTitle>Session prescription</SectionTitle>
            <div className="grid grid-cols-2 gap-6">
              <Stat label="Working sets" value={exercise.sets} />
              <Stat label="Time" value={exercise.duration} accent="#7fe7d6" />
            </div>
            <div className="mt-6 space-y-3 text-xs text-[#8c979d]">
              <div className="flex items-center gap-3">
                <Check size={14} className="text-[#baff45]" /> Control the eccentric phase
              </div>
              <div className="flex items-center gap-3">
                <Check size={14} className="text-[#baff45]" /> Stop one clean rep before form slips
              </div>
              <div className="flex items-center gap-3">
                <Check size={14} className="text-[#baff45]" /> Breathe behind the brace
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function AICoachPage() {
  const [playing, setPlaying] = useState(true);
  const [slow, setSlow] = useState(false);
  const [step, setStep] = useState(1);
  const timeline = [
    'Set your stance',
    'Brace before descent',
    'Drive through the floor',
    'Own the finish',
  ];
  return (
    <AppShell>
      <PageIntro
        eyebrow="Signature system · demo"
        title="AI Form Coach."
        description="See the rep before you perform it. This guided demo breaks down the front squat into four moments you can feel."
        action={<Chip tone="lime">Preview environment</Chip>}
      />
      <div className="grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
        <Card className="overflow-hidden p-2">
          <div className="relative">
            <WorkoutVisual large tone="#baff45" />
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#10151a]/80 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPlaying(!playing)}
                  className="grid size-9 place-items-center rounded-full bg-[#baff45] text-[#111319]"
                  aria-label={playing ? 'Pause demo' : 'Play demo'}
                  data-testid="button-coach-play"
                >
                  {playing ? (
                    <Pause size={15} fill="currentColor" />
                  ) : (
                    <Play size={15} fill="currentColor" />
                  )}
                </button>
                <button
                  onClick={() => setStep(1)}
                  className="text-[#b5bec0] hover:text-white"
                  aria-label="Restart demo"
                  data-testid="button-coach-restart"
                >
                  <RotateCcw size={15} />
                </button>
                <div className="h-1 w-28 rounded-full bg-[#435058] sm:w-52">
                  <div
                    className="h-full rounded-full bg-[#baff45]"
                    style={{ width: `${step * 25}%` }}
                  />
                </div>
                <span className="ff-mono text-[9px] text-[#8d999f]">0{step}:12</span>
              </div>
              <button
                onClick={() => setSlow(!slow)}
                className={`hidden items-center gap-2 rounded-lg border px-3 py-2 ff-mono text-[9px] uppercase tracking-[.12em] sm:flex ${slow ? 'border-[#baff45] text-[#baff45]' : 'border-[#364149] text-[#8d999f]'}`}
                data-testid="button-coach-slow"
              >
                <SkipForward size={13} /> {slow ? '0.5× slow' : '1× speed'}
              </button>
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="ff-mono text-[9px] uppercase tracking-[.18em] text-[#6f7b82]">
                  Movement / Front squat
                </div>
                <h2 className="ff-display mt-2 text-2xl font-semibold">
                  The rep, in four signals.
                </h2>
              </div>
              <button
                className="rounded-lg p-2 text-[#7e8990] hover:text-white"
                aria-label="Audio cues"
                data-testid="button-coach-audio"
              >
                <Volume2 size={17} />
              </button>
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-4">
              {timeline.map((item, i) => (
                <button
                  key={item}
                  onClick={() => setStep(i + 1)}
                  className={`rounded-xl border p-3 text-left ${step === i + 1 ? 'border-[#baff45]/55 bg-[#baff45]/10' : 'border-[#2c353c] bg-[#171c22]'}`}
                  data-testid={`button-coach-step-${i}`}
                >
                  <span
                    className={`ff-mono text-[9px] ${step === i + 1 ? 'text-[#baff45]' : 'text-[#66737b]'}`}
                  >
                    0{i + 1}
                  </span>
                  <div className="mt-3 text-[11px] font-bold leading-4">{item}</div>
                </button>
              ))}
            </div>
          </div>
        </Card>
        <div className="space-y-5">
          <Card className="border-[#baff45]/25 bg-[#baff45]/[.045] p-6">
            <div className="flex items-center gap-2 text-[#baff45]">
              <Sparkles size={17} />
              <span className="ff-mono text-[9px] uppercase tracking-[.18em]">
                Instruction panel
              </span>
            </div>
            <h3 className="ff-display mt-5 text-2xl font-semibold">{timeline[step - 1]}</h3>
            <p className="mt-3 text-sm leading-6 text-[#a4afb0]">
              {
                [
                  'Feet just outside hips. Toes out enough to let your knees track naturally.',
                  'Take air low into your trunk. Imagine your ribs stacking over your pelvis.',
                  'Push the floor away and keep your chest tall. Your knees and toes move together.',
                  'Stand tall without overextending. Reset your breath before the next rep.',
                ][step - 1]
              }
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-[#baff45]/15 pt-5 text-[11px] text-[#84918e]">
              <span className="grid size-7 place-items-center rounded-lg bg-[#baff45]/10 text-[#baff45]">
                <Volume2 size={13} />
              </span>{' '}
              Audio cue available
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#7fe7d6]" />
              <h3 className="text-sm font-bold">Camera analysis — coming soon</h3>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#87939a]">
              This prototype shows the coaching flow and visual reference only. Webcam pose analysis
              is not implemented.
            </p>
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-dashed border-[#414b52] px-3 py-3 text-[10px] text-[#6d7980]">
              <LockKeyhole size={13} /> Camera access is intentionally disabled
            </div>
          </Card>
          <Card className="p-6">
            <SectionTitle>Try another movement</SectionTitle>
            <Link
              href="/exercise/barbell-bench"
              className="flex items-center justify-between rounded-xl bg-[#171c22] p-3 text-xs font-bold hover:bg-[#20272c]"
              data-testid="link-coach-another-exercise"
            >
              <span>Barbell bench press</span>
              <ArrowRight size={14} className="text-[#baff45]" />
            </Link>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function MusclesPage() {
  const [group, setGroup] = useState('All');
  const visible = group === 'All' ? muscles : muscles.filter((muscle) => muscle.group === group);
  return (
    <AppShell>
      <PageIntro
        eyebrow="Anatomy explorer"
        title="Know what you’re training."
        description="A living map of your work. Select a region to see volume, recent signals, and movements that build it."
        action={<Chip tone="cyan">Week 03 · current</Chip>}
      />
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {['All', 'Upper body', 'Lower body', 'Trunk'].map((item) => (
          <button
            key={item}
            onClick={() => setGroup(item)}
            className={`shrink-0 rounded-xl border px-3 py-2 text-[11px] font-bold ${group === item ? 'border-[#7fe7d6] bg-[#7fe7d6] text-[#111319]' : 'border-[#303940] text-[#8d989e]'}`}
            data-testid={`button-muscle-filter-${item.toLowerCase().replaceAll(' ', '-')}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[.82fr_1.18fr]">
        <Card className="ff-grid relative min-h-[470px] overflow-hidden p-5 md:p-8">
          <div className="absolute left-6 top-6">
            <div className="ff-mono text-[9px] uppercase tracking-[.18em] text-[#69747b]">
              Body map / front
            </div>
            <div className="mt-2 text-xs text-[#8c979d]">12 active regions</div>
          </div>
          <div className="absolute left-1/2 top-1/2 h-[330px] w-[135px] -translate-x-1/2 -translate-y-1/2 rounded-[44%_44%_18%_18%] border border-[#7fe7d6]/40 bg-[#263434] shadow-[0_0_70px_rgba(127,231,214,.08)]">
            <div className="absolute left-1/2 top-[12%] size-[62px] -translate-x-1/2 rounded-full border border-[#7fe7d6]/50 bg-[#334645]" />
            <div className="absolute left-[8%] top-[27%] h-[72px] w-[47px] rounded-[55%_25%_50%_30%] bg-[#baff45]/60" />
            <div className="absolute right-[8%] top-[27%] h-[72px] w-[47px] rounded-[25%_55%_30%_50%] bg-[#baff45]/60" />
            <div className="absolute left-[15%] top-[48%] h-[115px] w-[42px] rounded-[40%_25%_25%_32%] bg-[#f5b35e]/55" />
            <div className="absolute right-[15%] top-[48%] h-[115px] w-[42px] rounded-[25%_40%_32%_25%] bg-[#f5b35e]/55" />
            <div className="absolute left-[41%] top-[27%] h-[100px] w-[25px] rounded-full bg-[#7fe7d6]/50" />
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex justify-between border-t border-[#2a3539] pt-4">
            <span className="ff-mono text-[9px] text-[#69747b]">ACTIVE LOAD</span>
            <span className="ff-mono text-[10px] text-[#baff45]">+14.8% this block</span>
          </div>
        </Card>
        <div className="grid gap-3 sm:grid-cols-2">
          {visible.map((muscle) => (
            <Link
              href={`/muscles/${muscle.id}`}
              key={muscle.id}
              className="ff-card group rounded-2xl p-5"
              data-testid={`card-muscle-${muscle.id}`}
            >
              <div className="flex items-start justify-between">
                <span
                  className="grid size-9 place-items-center rounded-xl text-xs font-bold"
                  style={{ backgroundColor: `${muscle.color}18`, color: muscle.color }}
                >
                  {muscle.name.slice(0, 2).toUpperCase()}
                </span>
                <ArrowUpRight size={15} className="text-[#67727a] group-hover:text-[#baff45]" />
              </div>
              <h3 className="mt-7 text-sm font-extrabold">{muscle.name}</h3>
              <div className="mt-1 text-[10px] text-[#717d85]">{muscle.group}</div>
              <div className="mt-5 flex items-end justify-between">
                <span className="ff-mono text-[10px] text-[#a0a9ad]">{muscle.volume}</span>
                <span className="text-[10px] font-bold text-[#baff45]">{muscle.trend}</span>
              </div>
              <div className="mt-3">
                <ProgressBar value={parseInt(muscle.trend, 10) + 55} color={muscle.color} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function MuscleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const muscle = muscles.find((item) => item.id === id) ?? muscles[0];
  return (
    <AppShell>
      <div className="mb-7 flex items-center gap-3 text-[11px] text-[#69747b]">
        <Link href="/muscles" className="hover:text-white" data-testid="link-back-muscles">
          <ChevronLeft size={15} className="inline" /> Anatomy explorer
        </Link>
        <span>/</span>
        <span>{muscle.name}</span>
      </div>
      <PageIntro
        eyebrow={`${muscle.group} · region detail`}
        title={`${muscle.name}, mapped.`}
        description="A focused look at the work you’re accumulating, the movements carrying it, and the next sensible stimulus."
        action={<Chip tone="lime">Trending {muscle.trend}</Chip>}
      />
      <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <Card className="p-6 md:p-8">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <div className="ff-mono text-[9px] uppercase tracking-[.18em] text-[#737e85]">
                Current volume
              </div>
              <div
                className="ff-display mt-3 text-5xl font-semibold"
                style={{ color: muscle.color }}
              >
                {muscle.volume.split(' ')[0]}
              </div>
              <div className="mt-1 text-xs text-[#7f8a91]">hard sets this week</div>
            </div>
            <span
              className="rounded-xl p-3"
              style={{ backgroundColor: `${muscle.color}18`, color: muscle.color }}
            >
              <BarChart3 size={20} />
            </span>
          </div>
          <div className="space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-[11px]">
                <span className="text-[#8c969b]">Weekly target</span>
                <span className="ff-mono text-[#d4d9d4]">12 / 16</span>
              </div>
              <ProgressBar value={75} color={muscle.color} />
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-[#2b343a] pt-5">
              <Stat label="Last hit" value="Yesterday" />
              <Stat label="Block trend" value={muscle.trend} accent={muscle.color} />
            </div>
          </div>
        </Card>
        <Card className="p-6 md:p-8">
          <SectionTitle
            action={
              <Link
                href="/exercise-library"
                className="text-[11px] font-bold text-[#baff45]"
                data-testid="link-muscle-library"
              >
                Browse all
              </Link>
            }
          >
            Associated movements
          </SectionTitle>
          <div className="space-y-2">
            {muscle.exercises.map((exercise, i) => (
              <Link
                key={exercise}
                href={`/exercise/${exercises.find((item) => item.name === exercise)?.id ?? 'barbell-bench'}`}
                className="group flex items-center gap-4 rounded-xl bg-[#171c22] p-4"
                data-testid={`link-muscle-exercise-${i}`}
              >
                <span className="ff-mono text-[10px] text-[#65717a]">0{i + 1}</span>
                <span className="flex-1 text-sm font-bold">{exercise}</span>
                <span className="text-[10px] text-[#77838a]">
                  {i === 0 ? 'Primary' : 'Support'}
                </span>
                <ArrowUpRight size={15} className="text-[#66737a] group-hover:text-[#baff45]" />
              </Link>
            ))}
          </div>
          <div className="mt-6 flex gap-3 rounded-xl border border-[#303940] p-4">
            <Info size={16} className="shrink-0 text-[#7fe7d6]" />
            <p className="text-[11px] leading-5 text-[#8a969b]">
              Muscle volume is a training heuristic, not a medical assessment. Use discomfort,
              fatigue, and form as your real-time signals.
            </p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function NutritionPage() {
  const [logged, setLogged] = useState<number[]>([0, 1]);
  const totalKcal = meals.reduce((sum, meal) => sum + meal.kcal, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0);
  void totalKcal;
  return (
    <AppShell>
      <PageIntro
        eyebrow="Fuel system · Thursday"
        title="Eat for the work."
        description="A high-protein day with enough energy to train hard and recover without turning food into another job."
        action={
          <Button variant="secondary" data-testid="button-nutrition-grocery">
            <Utensils size={15} /> Grocery list
          </Button>
        }
      />
      <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <Card className="p-5 md:p-7">
          <div className="flex items-start justify-between">
            <div>
              <Chip tone="lime">Today’s target</Chip>
              <h2 className="ff-display mt-4 text-3xl font-semibold">
                2,420 <span className="text-lg font-medium text-[#77838a]">kcal</span>
              </h2>
              <p className="mt-2 text-xs text-[#849096]">Muscle gain · training day</p>
            </div>
            <div className="relative grid size-24 place-items-center rounded-full border-[7px] border-[#2b3439] before:absolute before:inset-[-7px] before:rounded-full before:border-[7px] before:border-transparent before:border-t-[#baff45] before:border-r-[#baff45] before:rotate-45">
              <div className="text-center">
                <div className="text-sm font-extrabold">1,396</div>
                <div className="ff-mono text-[8px] text-[#77838a]">logged</div>
              </div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#2b343a] pt-5">
            <Stat label="Protein" value="123 g" delta="78%" />
            <Stat label="Carbs" value="164 g" accent="#7fe7d6" />
            <Stat label="Fats" value="48 g" accent="#f5b35e" />
          </div>
        </Card>
        <Card className="p-5 md:p-7">
          <SectionTitle
            action={<span className="ff-mono text-[9px] text-[#6e7980]">GOAL / 158G</span>}
          >
            Protein progress
          </SectionTitle>
          <div className="mt-8 flex items-center gap-5">
            <div className="ff-display text-4xl font-semibold text-[#7fe7d6]">
              {totalProtein}
              <span className="text-lg text-[#627078]">g</span>
            </div>
            <div className="flex-1">
              <ProgressBar value={78} color="#7fe7d6" />
              <p className="mt-2 text-[11px] text-[#7e8a91]">
                35 g left — a skyr bowl or chicken sandwich gets you there.
              </p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#171c22] p-3">
              <div className="ff-mono text-[9px] text-[#6d7880]">FIBER</div>
              <div className="mt-1 text-sm font-bold">22 / 30 g</div>
            </div>
            <div className="rounded-xl bg-[#171c22] p-3">
              <div className="ff-mono text-[9px] text-[#6d7880]">WATER</div>
              <div className="mt-1 text-sm font-bold">1.8 / 2.5 L</div>
            </div>
          </div>
        </Card>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_.7fr]">
        <div>
          <SectionTitle
            action={
              <Button variant="ghost" className="px-2 py-1" data-testid="button-add-meal">
                <Plus size={14} /> Add meal
              </Button>
            }
          >
            Meal plan
          </SectionTitle>
          <div className="space-y-2">
            {meals.map((meal, i) => (
              <div
                key={meal.name}
                className={`ff-card flex items-center gap-4 rounded-xl p-4 ${logged.includes(i) ? 'border-[#7fe7d6]/20' : ''}`}
              >
                <button
                  onClick={() =>
                    setLogged((prev) =>
                      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
                    )
                  }
                  className={`grid size-7 place-items-center rounded-full border ${logged.includes(i) ? 'border-[#7fe7d6] bg-[#7fe7d6] text-[#111319]' : 'border-[#3d484e] text-transparent'}`}
                  aria-label={`Log ${meal.name}`}
                  data-testid={`button-log-meal-${i}`}
                >
                  <Check size={14} />
                </button>
                <div className="ff-mono w-11 text-[10px] text-[#738087]">{meal.time}</div>
                <div className="flex-1">
                  <div className="text-xs font-extrabold">{meal.name}</div>
                  <div className="mt-1 text-[11px] text-[#7c878e]">{meal.detail}</div>
                </div>
                <div className="hidden text-right sm:block">
                  <div className="text-xs font-bold">{meal.kcal} kcal</div>
                  <div className="mt-1 text-[10px] text-[#7fe7d6]">{meal.protein} g protein</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <Card className="p-6">
            <SectionTitle action={<Sparkles size={15} className="text-[#baff45]" />}>
              Coach note
            </SectionTitle>
            <p className="text-sm leading-6 text-[#a1abad]">
              Your training days are stronger when lunch carries the load. Keep the easy protein
              visible and dinner can stay enjoyable.
            </p>
          </Card>
          <Card className="p-6">
            <div className="flex gap-3">
              <CircleHelp size={16} className="shrink-0 text-[#f5b35e]" />
              <p className="text-[10px] leading-5 text-[#849096]">
                Nutrition suggestions are general wellness guidance, not medical advice. If you have
                a health condition or specific dietary needs, consult a qualified professional.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function ProgressPage() {
  const [range, setRange] = useState('12 weeks');
  // Calculate points for future SVG usage
  void progressData.map((value, i) => `${i * 8.3},${112 - value}`).join(' ');
  return (
    <AppShell>
      <PageIntro
        eyebrow="Signal over time"
        title="Progress you can feel."
        description="Your training history, translated into a few useful signals. Look for the trend, then return to today."
        action={
          <div className="flex gap-1 rounded-xl border border-[#303940] bg-[#171c22] p-1">
            {['4 weeks', '12 weeks'].map((item) => (
              <button
                key={item}
                onClick={() => setRange(item)}
                className={`rounded-lg px-3 py-2 text-[10px] font-bold ${range === item ? 'bg-[#baff45] text-[#111319]' : 'text-[#7d8990]'}`}
                data-testid={`button-progress-range-${item.split(' ')[0]}`}
              >
                {item}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid gap-5 md:grid-cols-4">
        <Card className="p-5">
          <Stat label="Training streak" value="12 days" delta="Personal best" />
        </Card>
        <Card className="p-5">
          <Stat label="Total volume" value="84.2k kg" delta="+17.8% this block" accent="#7fe7d6" />
        </Card>
        <Card className="p-5">
          <Stat label="Sessions" value="47" delta="92% completed" accent="#f5b35e" />
        </Card>
        <Card className="p-5">
          <Stat label="Bodyweight" value="78.4 kg" delta="+1.8 kg / 12 weeks" accent="#93a8ff" />
        </Card>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <Card className="p-6 md:p-8">
          <SectionTitle
            action={<span className="ff-mono text-[9px] text-[#6c7880]">KG / WEEK</span>}
          >
            Volume trend · {range}
          </SectionTitle>
          <div className="mt-8 overflow-hidden">
            <div className="flex h-[220px] items-end gap-2 border-b border-l border-[#2e383e] px-3 pb-0 pt-5">
              {progressData.map((value, i) => (
                <div key={i} className="group relative flex h-full flex-1 items-end">
                  <div className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 -translate-y-2 rounded-md bg-[#baff45] px-2 py-1 ff-mono text-[9px] text-[#111319] group-hover:block">
                    {value * 100}
                  </div>
                  <div
                    className="w-full rounded-t-md bg-[#baff45]/60 transition-all group-hover:bg-[#baff45]"
                    style={{ height: `${value}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between pl-3 ff-mono text-[9px] text-[#69757c]">
              <span>JUN 03</span>
              <span>JUN 17</span>
              <span>JUL 01</span>
              <span>JUL 15</span>
              <span>AUG 14</span>
            </div>
          </div>
        </Card>
        <Card className="p-6 md:p-8">
          <SectionTitle>Recent PRs</SectionTitle>
          <div className="space-y-4">
            {[
              { name: 'Barbell bench press', value: '82.5 kg', delta: '+10 kg' },
              { name: 'Front squat', value: '75 kg', delta: '+7.5 kg' },
              { name: 'Neutral-grip pull-up', value: '+18 kg', delta: '+4 kg' },
            ].map((pr, i) => (
              <div className="flex items-center gap-3" key={pr.name}>
                <span className="grid size-8 place-items-center rounded-lg bg-[#f5b35e]/10 ff-mono text-[10px] text-[#f5b35e]">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <div className="text-xs font-bold">{pr.name}</div>
                  <div className="mt-1 text-[10px] text-[#737e85]">12 Aug 2025</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold">{pr.value}</div>
                  <div className="mt-1 text-[10px] text-[#baff45]">{pr.delta}</div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="secondary" className="mt-7 w-full" data-testid="button-log-pr">
            <Plus size={14} /> Log a personal best
          </Button>
        </Card>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[.75fr_1.25fr]">
        <Card className="p-6">
          <SectionTitle>Achievements</SectionTitle>
          <div className="space-y-3">
            {achievements.map((item, i) => (
              <div key={item.title} className="flex items-center gap-3 rounded-xl bg-[#171c22] p-3">
                <span
                  className={`grid size-9 place-items-center rounded-lg ${i === 1 ? 'bg-[#baff45] text-[#111319]' : 'bg-[#27302d] text-[#baff45]'}`}
                >
                  {i === 1 ? <Flame size={16} /> : <Check size={16} />}
                </span>
                <div>
                  <div className="text-xs font-bold">{item.title}</div>
                  <div className="mt-1 text-[10px] text-[#738087]">{item.date}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="border-[#baff45]/20 bg-[#baff45]/[.04] p-6">
          <div className="flex gap-4">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#baff45] text-[#111319]">
              <Sparkles size={19} />
            </div>
            <div>
              <div className="ff-mono text-[9px] uppercase tracking-[.2em] text-[#baff45]">
                AI progress readout
              </div>
              <h3 className="ff-display mt-3 text-2xl font-semibold">
                You’re building the right kind of momentum.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#9ca8a7]">
                Your lower-body volume has risen for four consecutive weeks while your completion
                rate stayed above 90%. That is a stronger signal than any single lift. Keep the
                current rhythm and nudge load only when the rep quality stays high.
              </p>
              <Link
                href="/my-plan"
                className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#baff45]"
                data-testid="link-progress-plan"
              >
                Return to this week <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  return (
    <AppShell>
      <PageIntro
        eyebrow="Identity · private workspace"
        title="Your profile."
        description="The details that shape how Formfit coaches you. Keep them current as your training life changes."
        action={
          <Button
            variant="secondary"
            onClick={() => setEditing(!editing)}
            data-testid="button-edit-profile"
          >
            <Pencil size={14} /> {editing ? 'Save changes' : 'Edit profile'}
          </Button>
        }
      />
      <div className="grid gap-5 lg:grid-cols-[.7fr_1.3fr]">
        <Card className="p-6 md:p-8">
          <div className="flex items-center gap-4">
            <div className="grid size-16 place-items-center rounded-2xl bg-[#baff45] ff-display text-xl font-semibold text-[#111319]">
              {profile.initials}
            </div>
            <div>
              <div className="ff-mono text-[9px] uppercase tracking-[.16em] text-[#baff45]">
                Member / 12 weeks
              </div>
              <h2 className="ff-display mt-1 text-2xl font-semibold">{name}</h2>
              <div className="mt-1 text-xs text-[#7b868d]">Level 04 · Builder</div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#2b343a] pt-6">
            <Stat label="Current weight" value={profile.weight} />
            <Stat label="Height" value={profile.height} accent="#7fe7d6" />
          </div>
        </Card>
        <Card className="p-6 md:p-8">
          {editing ? (
            <div className="space-y-5">
              <Field label="Display name">
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="ff-input"
                  data-testid="input-profile-name"
                />
              </Field>
              <Field label="Primary goal">
                <select
                  className="ff-input"
                  defaultValue="Build lean muscle"
                  data-testid="select-profile-goal"
                >
                  <option>Build lean muscle</option>
                  <option>Get stronger</option>
                  <option>Move better</option>
                </select>
              </Field>
              <Field label="Training days">
                <select
                  className="ff-input"
                  defaultValue="5 days / week"
                  data-testid="select-profile-days"
                >
                  <option>3 days / week</option>
                  <option>4 days / week</option>
                  <option>5 days / week</option>
                  <option>6 days / week</option>
                </select>
              </Field>
              <p className="text-[10px] text-[#6f7b82]">
                Changes are saved locally in this prototype.
              </p>
            </div>
          ) : (
            <>
              <SectionTitle>Training brief</SectionTitle>
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoRow label="Primary goal" value={profile.goal} />
                <InfoRow label="Experience" value={profile.level} />
                <InfoRow
                  label="Weekly rhythm"
                  value={`${profile.days} days · ${profile.minutes} min`}
                />
                <InfoRow label="Nutrition lens" value={profile.diet} />
              </div>
              <div className="mt-7 rounded-xl border border-[#303940] p-4">
                <div className="flex items-center gap-2 text-[#7fe7d6]">
                  <ShieldCheck size={15} />
                  <span className="text-xs font-bold">Your data, your call.</span>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-[#7c888e]">
                  Formfit keeps this profile focused on useful coaching context. Privacy controls
                  live in Settings.
                </p>
              </div>
            </>
          )}
        </Card>
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block ff-mono text-[9px] uppercase tracking-[.13em] text-[#748087]">
        {label}
      </span>
      {children}
    </label>
  );
}
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#171c22] p-4">
      <div className="ff-mono text-[9px] uppercase tracking-[.12em] text-[#6f7b82]">{label}</div>
      <div className="mt-2 text-sm font-bold">{value}</div>
    </div>
  );
}

function SettingsPage() {
  const [dark, setDark] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [units, setUnits] = useState('Metric');
  return (
    <AppShell>
      <PageIntro
        eyebrow="Workspace controls"
        title="Settings."
        description="Tune the interface, the reminders, and the way your training data is handled."
        action={<Chip tone="lime">Saved locally</Chip>}
      />
      <div className="mx-auto max-w-[880px] space-y-5">
        <SettingsCard
          icon={<Zap size={17} />}
          title="Experience"
          description="How Formfit shows up when you open it."
        >
          <SettingRow
            label="Dark workspace"
            description="Keep the high-contrast training floor on."
            control={
              <Toggle
                checked={dark}
                onChange={() => setDark(!dark)}
                label="Toggle dark workspace"
              />
            }
          />
          <SettingRow
            label="Units"
            description="Used for weight, height, and nutrition values."
            control={
              <div className="flex rounded-lg border border-[#303940] p-1">
                {['Metric', 'Imperial'].map((item) => (
                  <button
                    key={item}
                    onClick={() => setUnits(item)}
                    className={`px-3 py-1.5 text-[10px] font-bold ${units === item ? 'rounded-md bg-[#baff45] text-[#111319]' : 'text-[#77838a]'}`}
                    data-testid={`button-units-${item.toLowerCase()}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            }
          />
        </SettingsCard>
        <SettingsCard
          icon={<Bell size={17} />}
          title="Notifications"
          description="Useful nudges, never noise."
        >
          <SettingRow
            label="Training reminders"
            description="A gentle heads-up before your scheduled session."
            control={
              <Toggle
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                label="Toggle training reminders"
              />
            }
          />
          <SettingRow
            label="Weekly readout"
            description="A Sunday summary of your work and recovery."
            control={<Toggle checked label="Toggle weekly readout" />}
          />
        </SettingsCard>
        <SettingsCard
          icon={<LockKeyhole size={17} />}
          title="Privacy & account"
          description="Control the boundaries around your workspace."
        >
          <SettingRow
            label="Profile visibility"
            description="Your profile is private to this workspace."
            control={<Chip tone="cyan">Private</Chip>}
          />
          <SettingRow
            label="Export training history"
            description="Download a copy of your logged sessions."
            control={
              <Button variant="secondary" data-testid="button-export-history">
                Export CSV
              </Button>
            }
          />
          <SettingRow
            label="Account access"
            description="Manage sign-in and connected devices."
            control={
              <Button variant="ghost" data-testid="button-account-access">
                Manage <ArrowRight size={14} />
              </Button>
            }
          />
        </SettingsCard>
        <p className="px-1 text-[10px] leading-5 text-[#68737b]">
          Prototype note: settings are stored in session state for this demo. No external account or
          camera permissions are connected.
        </p>
      </div>
    </AppShell>
  );
}

function SettingsCard({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card className="p-5 md:p-7">
      <div className="flex items-start gap-3 border-b border-[#2b343a] pb-5">
        <span className="grid size-9 place-items-center rounded-xl bg-[#baff45]/10 text-[#baff45]">
          {icon}
        </span>
        <div>
          <h2 className="text-sm font-extrabold">{title}</h2>
          <p className="mt-1 text-xs text-[#7d888f]">{description}</p>
        </div>
      </div>
      <div>{children}</div>
    </Card>
  );
}
function SettingRow({
  label,
  description,
  control,
}: {
  label: string;
  description: string;
  control: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-5 border-b border-[#252e34] py-5 last:border-0">
      <div>
        <div className="text-xs font-bold">{label}</div>
        <div className="mt-1 text-[11px] text-[#77838a]">{description}</div>
      </div>
      {control}
    </div>
  );
}
function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange?: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-[#baff45]' : 'bg-[#3b444b]'}`}
      aria-label={label}
      data-testid={`toggle-${label.toLowerCase().replaceAll(' ', '-')}`}
    >
      <span
        className={`absolute top-1 size-4 rounded-full bg-[#111319] transition-transform ${checked ? 'left-6' : 'left-1'}`}
      />
    </button>
  );
}

export {
  DashboardPage,
  AssessmentPage,
  MyPlanPage,
  WorkoutsPage,
  WorkoutDetailPage,
  ExerciseLibraryPage,
  ExerciseDetailPage,
  AICoachPage,
  MusclesPage,
  MuscleDetailPage,
  NutritionPage,
  ProgressPage,
  ProfilePage,
  SettingsPage,
};
