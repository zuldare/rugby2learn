import type { Locale } from '../i18n';
import type { LawKey } from '../lib/laws';
import type { SignalName } from './signals';

export type { Locale, LawKey, SignalName };
export type Category = 'basics' | 'common-fouls' | 'ground' | 'set-pieces' | 'referee';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type EntityKind = 'player' | 'referee' | 'ball' | 'line' | 'zone' | 'posts';
export type Tone = 'neutral' | 'accent' | 'warn' | 'danger';
export type Team = 'a' | 'b';
export type Pose = 'standing' | 'bound' | 'ground';
export type Outcome = 'penalty' | 'free-kick' | 'scrum' | 'lineout' | 'play-on' | 'advantage-played';
export type Card = 'yellow' | 'red';

/** Metres: x along the pitch (0 = team a's try line), y across it (0–70). One grid unit is one metre. */
export type IsoPoint = { x: number; y: number; z?: number };

export type Entity = {
  id: string;
  kind: EntityKind;
  label?: string;
  pos: IsoPoint;
  /** Other end of a line, opposite corner of a zone. */
  to?: IsoPoint;
  team?: Team;
  /** Shirt number 1–15 (players only). */
  number?: number;
  pose?: Pose;
  tone: Tone;
};

/** What changes for one entity at a step; omitted fields carry over from the previous step. */
/** `arc`: true for a pass (ARC_HEIGHT), or the height in metres at mid-flight (kicks). */
export type Move = { entity: string; pos?: IsoPoint; to?: IsoPoint; pose?: Pose; arc?: boolean | number };

export type LawRef = { number: number; key: LawKey };
export type RefereeRef = { signal?: SignalName; law?: LawRef; outcome?: Outcome; card?: Card };

export type SceneStep = {
  id: string;
  visible: string[];
  highlight: string[];
  moves: Move[];
  referee?: RefereeRef;
};

export type PitchFrame = { from: IsoPoint; to: IsoPoint };
export type Scene = { frame: PitchFrame; entities: Entity[]; steps: SceneStep[] };

export type EntityState = { pos: IsoPoint; to?: IsoPoint; pose?: Pose };
/** Full state of every entity at one step, keyed by entity id. */
export type Snapshot = Record<string, EntityState>;

export type StepText = { id: string; title: string; html: string; describe: string };

export type QuizQuestion = { q: string; options: string[]; answer: number; explain: string };

export type Recap = { why: string; who: string[]; allowed: string[]; notAllowed: string[]; related: string[] };

export type LessonText = {
  title: string;
  summary: string;
  minutes: number;
  level: Level;
  steps: StepText[];
  recap: Recap;
  quiz: QuizQuestion[];
};

export type Lesson = {
  slug: string;
  category: Category;
  scene: Scene;
  texts: Record<Locale, LessonText>;
};

export type ResolvedStep = SceneStep & { text: StepText; snapshot: Snapshot; arcs: string[] };
