/**
 * Module minor-swords, English (KA3): the Swords, stage 1. Per card the essence, three keywords, the
 * eight spread roles and "What the picture shows". Meanings follow the Rider-Waite-Smith tradition,
 * the picture text describes this deck's painting: no people, only objects, places and traces.
 * Heavy cards stay honest, without threat. Written on its own, not translated line by line.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('swords', {
  '01': {
    essence: 'A clear thought that cuts through the fog.',
    keywords: 'Clarity · Truth · Breakthrough',
    roles: {
      situation: 'A thought suddenly comes into focus, and you see what this is really about.',
      challenge: 'Clarity can hurt when it ends a comfortable vagueness.',
      impulse: 'Say the one true thing you already know.',
      light: 'Your mind is awake and cannot be bribed. You can tell the essential from the decoration.',
      shadow: 'A sharp thought can wound when it is wielded without warmth. What are you using your blade for?',
      root: 'An insight you fought hard for gives you footing today.',
      possibility: 'One honest word could loosen a knot that has been stuck for a long time.',
      bridge: 'The Ace of Swords joins truth and peace. Olive and palm hang on either side of the crown.',
    },
    image:
      'A single sword stands upright on a mountain summit, its point to the sky, ringed by a small golden crown. An olive branch floats to the left, a palm frond to the right. Below the peak, mist and distant mountains lie in violet light.',
  },
  '02': {
    essence: 'A decision put off, and a heart that shields itself.',
    keywords: 'Indecision · Stalemate · Weighing up',
    roles: {
      situation: 'Two paths are evenly balanced, and you have not chosen yet.',
      challenge: 'Covering your eyes so you need not choose keeps you sitting on the bench.',
      impulse: 'Take your time, but set yourself a deadline and look at both sides openly.',
      light: 'You can pause before you act. That calm protects you from rash steps.',
      shadow: 'Balance can stiffen into a standstill with no room for feeling. What do you sense when you stop thinking?',
      root: 'A time when a choice hurt you still makes you careful today.',
      possibility: 'Once the cloth comes off, one direction could turn out clearer than you expect.',
      bridge: 'The Two joins head and heart. The swords cross, and the sea behind them keeps moving.',
    },
    image:
      'Two swords cross in mid-air above a stone bench by the sea. A white folded cloth lies on the bench like a blindfold set aside. Rocks rise from the dark water, and a thin crescent moon is mirrored in it.',
  },
  '03': {
    essence: 'Heartache: a truth that strikes home.',
    keywords: 'Pain · Sorrow · Truth',
    roles: {
      situation: 'Something has struck you, and it hurts.',
      challenge: 'Wanting to be rid of the pain quickly can bury it deeper.',
      impulse: 'Allow yourself to grieve, and tell someone you trust what wounded you.',
      light: 'Looking honestly at pain takes away some of its terror. It is part of having a living heart.',
      shadow: 'An old wound can turn into a story told over and over. What does it need in order to close?',
      root: 'A disappointment or a hard sentence is still ringing in your ears.',
      possibility: 'After the rain, a quieter and clearer view of what happened could emerge.',
      bridge: 'The Three joins pain and truth. What hurts also shows what matters to you.',
    },
    image:
      'Three swords pierce a red heart that looks as if it were made of glass. Rain falls from heavy storm clouds, and drops bead on its smooth surface. Nothing in the picture softens the pain, and yet the heart stays whole.',
  },
  '04': {
    essence: 'Rest after the struggle: stillness, so that strength can return.',
    keywords: 'Rest · Recovery · Retreat',
    roles: {
      situation: 'You are worn out, and body and mind are asking for a break.',
      challenge: 'Resting is hard when your head keeps fighting.',
      impulse: 'Deliberately set one task aside for today and rest.',
      light: 'Retreat is not weakness. In the quiet, what makes you strong again gathers itself.',
      shadow: 'A break can become a hiding place you never leave. Are you resting, or avoiding something?',
      root: 'A demanding time lies behind you and still needs digesting.',
      possibility: 'After a proper rest, a problem could look smaller than it does today.',
      bridge: 'The Four joins struggle and recovery. Three swords hang on the wall, one lies quietly on the bench.',
    },
    image:
      'In a quiet stone chamber, three swords hang point down on the wall. A fourth lies flat on a stone bench. Violet light falls into the room through a narrow arched window.',
  },
  '05': {
    essence: 'A victory that tastes hollow: a quarrel nobody wins.',
    keywords: 'Conflict · Defeat · Pride',
    roles: {
      situation: 'A dispute is over, but the field does not look as if anyone won.',
      challenge: 'Insisting on being right can cost more than it gains.',
      impulse: 'Ask yourself whether this fight is worth it, and drop it if need be.',
      light: 'You can tell when a victory becomes too expensive. That insight is a kind of strength.',
      shadow: 'Needing to win can cost you the people around you. Which fight is actually over already?',
      root: 'An earlier conflict has left traces that still lie in the sand.',
      possibility: 'One step back could make room for an honest reconciliation.',
      bridge: 'The Five joins pride and insight. Some swords may simply be left where they fell.',
    },
    image:
      'On a grey beach, three swords stand upright in the wet sand, and two more lie carelessly in front of them. Dark storm clouds hang over a churning sea. It looks like the aftermath of a quarrel no one won.',
  },
  '06': {
    essence: 'Passage: from troubled water towards a calmer shore.',
    keywords: 'Passage · Moving on · Calm',
    roles: {
      situation: 'You are leaving a hard situation and travelling towards something calmer.',
      challenge: 'Old baggage comes along for the ride, even as the shore changes.',
      impulse: 'Consciously leave one worry behind, and turn your gaze forward.',
      light: 'You have the courage to leave turmoil behind. Every stroke brings calmer water closer.',
      shadow: 'Moving on helps little if you take every sword with you. Which of them may stay behind?',
      root: 'A turbulent time taught you when it is time to go.',
      possibility: 'On the far shore, surroundings where you can breathe again could be waiting.',
      bridge: 'The Six joins leaving and arriving. The water grows calmer the nearer the shore.',
    },
    image:
      'A small wooden boat drifts on the water with six swords standing upright in it. In front the water is still choppy, while towards the wooded shore it turns smooth. The sky is a violet dusk.',
  },
  '07': {
    essence: 'Stealth and cunning: something being done behind others’ backs.',
    keywords: 'Cunning · Strategy · Stealth',
    roles: {
      situation: 'Something is happening out of sight, perhaps through you, perhaps around you.',
      challenge: 'Trying to get through alone often means taking more than can be carried.',
      impulse: 'Ask whether your way could be open rather than hidden.',
      light: 'You can act cleverly and strategically when the direct route is blocked.',
      shadow: 'A shortcut can cost trust, including your own. What would you have to hide, and why?',
      root: 'A time when openness worked against you has made you cautious.',
      possibility: 'A wiser, more honest route could appear once you stop trying to solve everything alone.',
      bridge: 'The Seven joins skill and sincerity. Two swords stay standing, a sign of what was not taken.',
    },
    image:
      'Two swords are stuck in the grass in front of striped tents. In the foreground five more lie bundled in a striped cloth, as if carried off in a hurry and dropped. Mist hangs over the camp in the early morning.',
  },
  '08': {
    essence: 'Feeling trapped while the way out stands open.',
    keywords: 'Confinement · Circling thoughts · Way out',
    roles: {
      situation: 'You feel hemmed in, and every direction seems blocked.',
      challenge: 'Your thoughts circle so tightly that the gaps in the ring become invisible.',
      impulse: 'Look for one small step that is possible today.',
      light: 'Recognising that the tightness is partly in your head already wins back some freedom.',
      shadow: 'Helplessness can grow familiar and shelter you from decisions. Which sword is really in your way?',
      root: 'Old beliefs about what you can or may do are drawing their circles.',
      possibility: 'A change of perspective could reveal the gap you can walk through.',
      bridge: 'The Eight joins captivity and freedom. The cloth already lies on the ground.',
    },
    image:
      'Eight swords stand in a loose ring in boggy ground, with gaps between them. A white cloth lies in the damp grass at the centre. In the distance a castle with a single light stands out against the dark.',
  },
  '09': {
    essence: 'Night-time worries that seem bigger than they do by day.',
    keywords: 'Worry · Sleeplessness · Brooding',
    roles: {
      situation: 'Worries are keeping you awake and weigh more than usual.',
      challenge: 'Brooding feeds on itself and paints pictures larger than the situation.',
      impulse: 'Write your worries down, and ask of each one how much of it is real right now.',
      light: 'You take things seriously and feel deeply. That care is a strength once it has limits.',
      shadow: 'Fear likes the dark and being alone. Who could you share what keeps you awake with?',
      root: 'A weight you carried alone for a long time makes itself felt in the quiet hours.',
      possibility: 'In daylight and in conversation, a worry could lose its edge.',
      bridge: 'The Nine joins night and morning. The candle burns, even though the room is dark.',
    },
    image:
      'On a dark wall, nine swords hang horizontally one above another, like thoughts on a long night. Below them stands a narrow bed with a rumpled blanket. On a stool beside it a small candle is burning.',
  },
  '10': {
    essence: 'A painful ending that marks the lowest point.',
    keywords: 'Ending · Rock bottom · New start',
    roles: {
      situation: 'Something has come to an end, more finally than you wanted.',
      challenge: 'In the pain of an ending it is hard to see that things need not sink any lower.',
      impulse: 'Acknowledge that something is over, and give yourself time to gather yourself.',
      light: 'Rock bottom has something freeing about it. From here, every path leads upwards.',
      shadow: 'Some endings are made bigger than they are. Is everything really over, or one particular part?',
      root: 'A long strain has built up to this point.',
      possibility: 'There is already a strip of light on the horizon, and with it the chance of a new day.',
      bridge: 'The Ten joins ending and beginning. Behind the swords, morning is breaking.',
    },
    image:
      'Ten swords are driven deep into cracked, dark ground. The sky above is black, but a golden band glows on the horizon where the light is coming back. The night is already giving way, even though it still lies over the land.',
  },
  page: {
    essence: 'An alert, curious mind that asks questions.',
    keywords: 'Alertness · Curiosity · Seeking truth',
    roles: {
      situation: 'New thoughts and questions are whirling up, and you want to understand.',
      challenge: 'Curiosity can tip into mistrust when every answer only raises new doubts.',
      impulse: 'Ask a question you have not dared to ask so far.',
      light: 'Your mind is wide awake and nimble. You notice quickly when something is off.',
      shadow: 'Sharp words can outrun careful thought. Where would listening help more today?',
      root: 'An early delight in asking and knowing is still your tool.',
      possibility: 'A message or an idea could blow fresh air into stuck thinking.',
      bridge: 'The Page joins curiosity and vigilance. The ribbon flutters, the sword stands still.',
    },
    image:
      'On a windswept hill a sword stands upright in the rock, a pale ribbon fluttering from its grip. Birds cross a restless sky. The grass bends in the wind, and everything is moving except the blade.',
  },
  knight: {
    essence: 'Quick thinking, quick action: a storm with a goal.',
    keywords: 'Resolve · Speed · Directness',
    roles: {
      situation: 'The situation calls for swift, decisive action.',
      challenge: 'In the storm of doing, tact and consequences are easily left behind.',
      impulse: 'Act decisively, but first check that you are riding in the right direction.',
      light: 'You can act clearly and fearlessly while others are still hesitating.',
      shadow: 'Directness without care leaves marks. Who have you come too close to in your eagerness?',
      root: 'Times when hesitation cost dearly still spur you on.',
      possibility: 'Your resolve could get a stuck matter moving.',
      bridge: 'The Knight joins wind and direction. The tree bends, the horse holds its course.',
    },
    image:
      'A grey-white horse with no rider leaps at a gallop across a windy slope, with a blue saddle cloth and a sword strapped to the saddle. A lone tree bends in the gale at the edge. Clouds race over the distant mountains.',
  },
  queen: {
    essence: 'Clear sight and honest words, won through experience.',
    keywords: 'Clarity · Independence · Honesty',
    roles: {
      situation: 'A clear view and honest words matter more right now than being agreeable.',
      challenge: 'Clarity can come across as cold when it lacks warmth.',
      impulse: 'Say kindly but plainly what you see.',
      light: 'You are not easily fooled, not even by yourself. Your honesty builds trust.',
      shadow: 'Past disappointment can harden into armour that lets no one in. Where could you allow yourself to be softer?',
      root: 'Difficult experiences sharpened your view and shaped your independence.',
      possibility: 'An open, clear conversation could free a situation that has gone unspoken for a long time.',
      bridge: 'The Queen joins sharpness and breadth. The sky above her throne is bright and open.',
    },
    image:
      'A plain stone throne stands on a rock high above a sea of cloud. A sword leans against its armrest. The sky is bright and clear, and a single bird is circling.',
  },
  king: {
    essence: 'Judgement: a clear mind that decides fairly.',
    keywords: 'Judgement · Authority · Fairness',
    roles: {
      situation: 'A decision needs a clear head and fair standards.',
      challenge: 'Strict logic can forget that real lives stand behind every question.',
      impulse: 'Weigh the facts, then decide without dithering.',
      light: 'You can look at things soberly and judge fairly. Others rely on your clarity.',
      shadow: 'Authority can grow rigid when it no longer allows contradiction. When did you last let yourself be persuaded?',
      root: 'Long experience of weighing things up gave you your judgement.',
      possibility: 'A clear, fair decision could bring order to a confusing situation.',
      bridge: 'The King joins intellect and responsibility. His throne stands high, with the clouds below it.',
    },
    image:
      'A tall, austere stone throne stands on a rock surrounded by drifting clouds. A sword leans upright against the seat. Two birds fly across the deep violet sky.',
  },
});
