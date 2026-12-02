/**
 * Module spreads, English (V05.2). Spread frames: role names, name, tagline and intro per spread,
 * label and question per position. Card texts come from core (R1–R3) and cards-deep (R4–R8).
 * No position promises an outcome or claims to know what others think. "Two paths" and
 * "Connection" are edition spreads and only appear with that right.
 */
import type { TextTable } from './registry.ts';

export const texts: TextTable = {
  // ---- Roles R1–R8 (card page, level 3)
  'role.situation.label': 'Core',
  'role.challenge.label': 'Challenge',
  'role.impulse.label': 'Next step',
  'role.light.label': 'Light',
  'role.shadow.label': 'Shadow',
  'role.root.label': 'Root',
  'role.possibility.label': 'Possibility',
  'role.bridge.label': 'Bridge',

  // ---- Overview, the classic spread of three cards (positions and intro from core; the questions only
  // for turning the cards). Sample S-103: no longer "Three cards", which doubled the "3 cards" beside it.
  'spread.classic-3.name': 'Overview',
  'spread.classic-3.tagline': 'Situation, challenge and next step for an open question.',
  'spread.classic-3.asks': 'Where do you stand? · What holds you back? · What helps you on?',
  'spread.classic-3.prompt': 'Think of an open question that is on your mind.',
  'pos.classic-3.1.question': 'Where do you stand right now?',
  'pos.classic-3.2.question': 'What holds you back?',
  'pos.classic-3.3.question': 'What helps you on?',

  // ---- Light and shadow
  'spread.light-shadow-3.name': 'Light and shadow',
  'spread.light-shadow-3.tagline': 'What carries you, what you may be overlooking and what joins the two.',
  'spread.light-shadow-3.asks': 'What carries you? · What do you overlook? · What joins the two?',
  'spread.light-shadow-3.prompt': 'Think of a situation you want to see from both sides.',
  'spread.light-shadow-3.intro':
    'This spread looks at both sides of the same situation. The first card shows what carries you, the second what lies in shadow, and the third how the two can come together.',
  'pos.light-shadow-3.1.label': 'Light',
  'pos.light-shadow-3.1.question': 'What carries you?',
  'pos.light-shadow-3.2.label': 'Shadow',
  'pos.light-shadow-3.2.question': 'What might you be overlooking?',
  'pos.light-shadow-3.3.label': 'Bridge',
  'pos.light-shadow-3.3.question': 'What joins the two sides?',

  // ---- New beginning
  'spread.new-beginning-4.name': 'New beginning',
  'spread.new-beginning-4.tagline': 'For transitions: what ends, what stays, what begins and where you can start.',
  'spread.new-beginning-4.asks': 'What ends? · What stays? · What begins? · Where do you start?',
  'spread.new-beginning-4.prompt': 'Think of a transition: what is ending, what is starting?',
  'spread.new-beginning-4.intro':
    'A new beginning rarely starts from zero. This spread sorts out what is ending, what you take with you and what could open up, and closes with a first step.',
  'pos.new-beginning-4.1.label': 'What ends',
  'pos.new-beginning-4.1.question': 'What may come to an end?',
  'pos.new-beginning-4.2.label': 'What stays',
  'pos.new-beginning-4.2.question': 'What do you take with you?',
  'pos.new-beginning-4.3.label': 'What begins',
  'pos.new-beginning-4.3.question': 'What could open up?',
  'pos.new-beginning-4.4.label': 'First step',
  'pos.new-beginning-4.4.question': 'Where can you start?',

  // ---- Looking back (from journey day 7 or 30, from your own cards)
  'spread.review-week.name': 'Looking back on the week',
  'spread.review-week.tagline': 'Your cards from the last seven journey days and one new card for what matters now.',
  'spread.review-week.asks': 'What lingers from the week? · What matters now?',
  'spread.review-week.prompt': 'Think back over the last seven days.',
  'spread.review-week.intro':
    'This spread starts with your own cards from the last seven journey days. The card you met most often among them shows what lingers, and one new card looks at what matters now.',
  'pos.review-week.1.label': 'What lingers',
  'pos.review-week.1.question': 'What lingers from these days?',
  'pos.review-week.2.label': 'What matters now',
  'pos.review-week.2.question': 'What next step is possible?',
  'review.week.past': 'Your week in cards',
  'spread.review-month.name': 'Looking back on the month',
  'spread.review-month.tagline': 'Your cards from the last thirty journey days and one new card for what matters now.',
  'spread.review-month.asks': 'What has stayed with you? · What do you take along?',
  'spread.review-month.prompt': 'Think back over the last month.',
  'spread.review-month.intro':
    'A month leaves more traces than everyday life lets you notice. From your own cards, the one that came with you most often steps forward, and a new card asks what you want to take from it.',
  'pos.review-month.1.label': 'What came with you',
  'pos.review-month.1.question': 'What lingers from this month?',
  'pos.review-month.2.label': 'What matters now',
  'pos.review-month.2.question': 'What do you want to take with you?',
  'review.month.past': 'Your month in cards',

  // ---- Two paths (edition, theme change & decisions)
  'spread.two-ways-5.name': 'Two paths',
  'spread.two-ways-5.tagline': 'For a decision: what each path stirs in you.',
  'spread.two-ways-5.asks': 'What is it about? · What does path A stir? · And path B? · What counts? · What helps you weigh?',
  'spread.two-ways-5.prompt': 'Think of a decision: what is path A, what is path B?',
  'spread.two-ways-5.intro':
    'This spread does not say which path is right. It shows what each path stirs in you, what truly matters to you and which advice can help you weigh them up.',
  'pos.two-ways-5.1.label': 'The question',
  'pos.two-ways-5.1.question': 'What is at the heart of your decision?',
  'pos.two-ways-5.2.label': 'Path A',
  'pos.two-ways-5.2.question': 'What does this path stir in you?',
  'pos.two-ways-5.3.label': 'Path B',
  'pos.two-ways-5.3.question': 'What does this path touch in you?',
  'pos.two-ways-5.4.label': 'What truly matters',
  'pos.two-ways-5.4.question': 'What truly matters to you here?',
  'pos.two-ways-5.5.label': 'Advice',
  'pos.two-ways-5.5.question': 'What can help you weigh it up?',

  // ---- Connection (edition, theme love & relationships): your own side only
  'spread.connection-5.name': 'Connection',
  'spread.connection-5.tagline': 'For a relationship, from your side: what you give, what you need and what connects you.',
  'spread.connection-5.asks': 'Where do you stand? · What connects you? · What do you give? · What do you need? · What is up to you?',
  'spread.connection-5.prompt': 'Think of a connection, from your side only.',
  'spread.connection-5.intro':
    'This spread looks only at your side of a connection. It says nothing about the other person’s thoughts or feelings. It helps you see your own part more clearly.',
  'pos.connection-5.1.label': 'Me',
  'pos.connection-5.1.question': 'Where do you stand in this connection right now?',
  'pos.connection-5.2.label': 'The connection',
  'pos.connection-5.2.question': 'What connects the two of you?',
  'pos.connection-5.3.label': 'What I give',
  'pos.connection-5.3.question': 'What are you bringing to it?',
  'pos.connection-5.4.label': 'What I need',
  'pos.connection-5.4.question': 'What might you be overlooking about your own needs?',
  'pos.connection-5.5.label': 'Next step',
  'pos.connection-5.5.question': 'What next step is yours to take?',

  // ---- Inner conflict (Edition, theme self)
  'spread.inner-conflict-4.name': 'Inner conflict',
  'spread.inner-conflict-4.tagline': 'When two sides pull in you: what each one says, what both want and what connects them.',
  'spread.inner-conflict-4.asks': 'What does one side say? · And the other? · What do both want? · What joins them?',
  'spread.inner-conflict-4.prompt': 'Think of two sides in you that pull in different directions.',
  'spread.inner-conflict-4.intro':
    'An inner conflict is rarely a mistake, usually two legitimate sides are speaking. This spread does not decide for you. It lets both sides speak and shows their shared wish and what can connect them.',
  'pos.inner-conflict-4.1.label': 'One side',
  'pos.inner-conflict-4.1.question': 'What does one side in you say?',
  'pos.inner-conflict-4.2.label': 'The other side',
  'pos.inner-conflict-4.2.question': 'What does the other side hold against it?',
  'pos.inner-conflict-4.3.label': 'What both want',
  'pos.inner-conflict-4.3.question': 'What do both sides want for you?',
  'pos.inner-conflict-4.4.label': 'Bridge',
  'pos.inner-conflict-4.4.question': 'What could bring both sides together?',

  // ---- Life arc (Edition, theme self): the largest spread, seven cards
  'spread.life-arc-7.name': 'Life arc',
  'spread.life-arc-7.tagline': 'Seven cards for the long arc: where you come from, where you stand and what can open.',
  'spread.life-arc-7.asks': 'What shaped you? · Where do you stand? · What carries you? · What do you overlook? · What opens up? · What makes you grow? · What is your next step?',
  'spread.life-arc-7.prompt': 'Take your time and think of your path so far.',
  'spread.life-arc-7.intro':
    'This spread takes its time for the long arc. It puts in order where you come from, what carries you, what opens and what tests you. It ends with a step that is possible from here.',
  'pos.life-arc-7.1.label': 'Where you come from',
  'pos.life-arc-7.1.question': 'What has shaped you up to here?',
  'pos.life-arc-7.2.label': 'Where you stand',
  'pos.life-arc-7.2.question': 'What defines your situation today?',
  'pos.life-arc-7.3.label': 'What carries you',
  'pos.life-arc-7.3.question': 'What can you build on?',
  'pos.life-arc-7.4.label': 'What you overlook',
  'pos.life-arc-7.4.question': 'What easily stays in the shadow?',
  'pos.life-arc-7.5.label': 'What can open',
  'pos.life-arc-7.5.question': 'Which possibility is showing?',
  'pos.life-arc-7.6.label': 'What tests you',
  'pos.life-arc-7.6.question': 'Where are you growing right now?',
  'pos.life-arc-7.7.label': 'Next step',
  'pos.life-arc-7.7.question': 'What can you do next?',
};
