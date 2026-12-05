/**
 * Module minor-coins, English (KA3): the Pentacles, stage 1. Per card the essence, three keywords,
 * the eight spread roles and "What the picture shows". Meanings follow the Rider-Waite-Smith
 * tradition, the picture text describes this deck's painting: no people, only objects, places,
 * animals and traces. No money advice: Pentacles stand for ground, body, work and worth.
 * Written on its own, not translated line by line from the German.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('coins', {
  '01': {
    essence: 'A tangible beginning: an opportunity with solid ground beneath it.',
    keywords: 'Opportunity · Ground · Thriving',
    roles: {
      situation: 'A concrete possibility lies in front of you, solid and within reach.',
      challenge: 'A good opportunity is of little use if it is only admired and never picked up.',
      impulse: 'Take one practical step today that gives a good idea some ground.',
      light: 'You can spot opportunities and give them shape. What you start is allowed to grow.',
      shadow: 'Security can matter so much that there is no room left for risk. What would you plant if you needed no certainty first?',
      root: 'Solid ground you created for yourself makes this beginning possible.',
      possibility: 'Through the arch runs a path on which something lasting could take shape.',
      bridge: 'The Ace of Pentacles joins idea and reality. The coin lies in the grass, the path runs on.',
    },
    image:
      'A large gold coin bearing a star lies in glowing grass. Behind it a thick green arch curves overhead, and a path runs through it towards distant mountains. White lilies bloom on either side.',
  },
  '02': {
    essence: 'Keeping your balance while much is in motion.',
    keywords: 'Balance · Agility · Juggling',
    roles: {
      situation: 'Several tasks need holding at once, and you are juggling.',
      challenge: 'Keeping everything in the air leaves little chance to rest.',
      impulse: 'Decide which two things come first today, and let the rest wait for a while.',
      light: 'You are flexible and find a rhythm even in unsettled times.',
      shadow: 'Constant balancing can distract from the fact that something is simply too much. What could go altogether?',
      root: 'Experience with shifting demands has made you nimble.',
      possibility: 'Meeting the waves lightly, you could settle into a good rhythm.',
      bridge: 'The Two joins motion and hold. The ribbon swings, and still both coins stay inside it.',
    },
    image:
      'Two gold coins float inside the loops of a green ribbon twisted into a sideways eight. Beneath them a lively sea rolls, with two small sailing ships riding up and down the waves. The sky glows pink.',
  },
  '03': {
    essence: 'Building together: skill, plan and teamwork.',
    keywords: 'Craft · Teamwork · Skill',
    roles: {
      situation: 'A project is succeeding through cooperation and good craft.',
      challenge: 'Wanting to do everything yourself means missing what others could add.',
      impulse: 'Ask for advice or help from someone who can do what you cannot.',
      light: 'Your abilities are seen and needed. Together you are making something that lasts.',
      shadow: 'Perfectionism can leave a work standing in its scaffolding for ever. When is it good enough to move on?',
      root: 'Patient learning and earlier work form the foundation of this building.',
      possibility: 'A shared plan could grow into something everyone involved is proud of.',
      bridge: 'The Three joins plan and execution. Drawing and tools lie side by side on the workbench.',
    },
    image:
      'A pointed stone arch is still surrounded by wooden scaffolding, three coins set into its stones. In front stands a workbench with a mallet, a chisel and a building plan rolled out. Wooded hills lie behind under a bright sky.',
  },
  '04': {
    essence: 'Holding on: security that can also confine.',
    keywords: 'Security · Holding on · Control',
    roles: {
      situation: 'You are holding tight to what you have, whether possessions, habits or plans.',
      challenge: 'Gripping too tightly also keeps anything new from getting in.',
      impulse: 'Loosen your grip in one place and see what happens.',
      light: 'You know what matters to you and protect it. Good boundaries give stability.',
      shadow: 'Fear of losing something can turn a chest into a prison. What are you keeping safe, and what is keeping you?',
      root: 'A time of scarcity or uncertainty has made you careful.',
      possibility: 'With a little more openness, security could turn into generosity.',
      bridge: 'The Four joins keeping and sharing. The town behind it lives on exchange.',
    },
    image:
      'A heavy wooden chest with iron fittings and a lock stands on an old stone wall. One coin lies on the lid, two lean against its sides, and a fourth lies in front. In the background the windows of a town glow in the dusk.',
  },
  '05': {
    essence: 'Hardship and cold, and a light burning close by.',
    keywords: 'Hardship · Exclusion · Help',
    roles: {
      situation: 'You feel needy right now, left out in the cold or abandoned by luck.',
      challenge: 'In the cold it is hard to notice the light in the window.',
      impulse: 'Ask for help, even if it takes an effort.',
      light: 'Knowing hardship makes warmth all the more precious. You know what really counts.',
      shadow: 'Pride or shame can keep you standing outside a door that would open. Where could you knock?',
      root: 'A hard time, whether financial, physical or emotional, still lingers.',
      possibility: 'Support could be waiting very close by, once you let yourself be seen.',
      bridge: 'The Five joins need and refuge. The window shines into the same night.',
    },
    image:
      'On a snowy stone wall a window glows warmly in the night, five coins set into its glass. A wooden crutch leans against the wall. Footprints lead through the snow past the window.',
  },
  '06': {
    essence: 'Giving and receiving in balance.',
    keywords: 'Generosity · Balance · Sharing',
    roles: {
      situation: 'This is about giving and receiving, about help and about fairness.',
      challenge: 'Generosity can create dependence when the balance is missing.',
      impulse: 'Pass something on, or accept help without feeling small.',
      light: 'You can share what you have and also accept what is given to you.',
      shadow: 'Always being the giver also means keeping power. Could you be the empty bowl for once?',
      root: 'Experiences of support, given or received, shape how you handle plenty.',
      possibility: 'A fair exchange could set a relationship or a situation right.',
      bridge: 'The Six joins plenty and need. The scales hang above the empty bowl.',
    },
    image:
      'A pair of scales hangs from a level branch hung with vine leaves, three coins in each pan. Below stands an empty wooden bowl on a stone ledge. A warm evening sky glows behind everything.',
  },
  '07': {
    essence: 'Being patient with what grows.',
    keywords: 'Patience · Growth · Review',
    roles: {
      situation: 'You have sown and tended a great deal, and now you pause to see what has grown.',
      challenge: 'Impatience makes the fruit look smaller than it is.',
      impulse: 'Look honestly at where things stand: what is thriving, and what still needs time?',
      light: 'You can wait without giving up. Thinking in long stretches is a strength.',
      shadow: 'Endless weighing up can delay the harvest. What is already ripe?',
      root: 'Steady work over a long time made this fruit possible.',
      possibility: 'With a little patience, the effort could turn out to have been worth it.',
      bridge: 'The Seven joins working and waiting. The hoe leans against the tree, ready for tomorrow.',
    },
    image:
      'A young, sturdy tree with vine leaves bears seven gold coins like fruit. A hoe leans against its trunk. Behind it a tilled field stretches out in the evening light.',
  },
  '08': {
    essence: 'Devotion to craft: practice, care and mastery.',
    keywords: 'Diligence · Care · Practice',
    roles: {
      situation: 'You are working at something step by step and getting better as you go.',
      challenge: 'Repetition can grow dull when you lose sight of the goal.',
      impulse: 'Give one thing your full attention today, as well as you can.',
      light: 'Your care shows in the details. With every coin your skill grows.',
      shadow: 'Hard work can become a way of escaping everything else. What are you really working so hard for?',
      root: 'Patient practice over a long time has shaped your skill.',
      possibility: 'If you keep at it, skill could ripen into real mastery.',
      bridge: 'The Eight joins work and meaning. The finished coins hang on the post, one still lies on the bench.',
    },
    image:
      'Under a simple tiled lean-to stands a workbench with a hammer and chisel. Six finished coins hang one below the other on the wooden post, a seventh lies half-worked on the bench, and an eighth leans against a table leg. A town sits on a hill in the distance.',
  },
  '09': {
    essence: 'Self-reliance, and enjoying the fruits of your own work.',
    keywords: 'Independence · Pleasure · Grace',
    roles: {
      situation: 'You are harvesting what you built, and may enjoy it in peace.',
      challenge: 'Independence can turn lonely when it no longer needs anyone.',
      impulse: 'Treat yourself today to something lovely that you made possible yourself.',
      light: 'You have made yourself a garden of your own. Your self-reliance gives you dignity.',
      shadow: 'A private garden can become a wall that no visitor gets past. Who do you share your harvest with?',
      root: 'Discipline and self-trust earned you this independence.',
      possibility: 'Your self-reliance could grow into a quiet contentment that lasts.',
      bridge: 'The Nine joins freedom and discipline. The falcon wears its hood and still sits perfectly calm.',
    },
    image:
      'In a walled vineyard, heavy grapes hang among nine coins that shine on the wall. A falcon in a leather hood sits on a wooden perch. Everything looks well tended, warm and quiet.',
  },
  '10': {
    essence: 'Lasting abundance: roots, family and a legacy that endures.',
    keywords: 'Permanence · Family · Legacy',
    roles: {
      situation: 'This concerns what lasts beyond you: family, home, values.',
      challenge: 'The expectations of family or tradition can weigh more than your own wishes.',
      impulse: 'Honour what you were given, and think about what you would like to pass on.',
      light: 'You have roots and a home that holds. Generosity across generations grows from that.',
      shadow: 'Security and tradition can smother what wants to grow anew. Which part of it is truly yours?',
      root: 'Where you come from and your family story run deep in your values.',
      possibility: 'What you are building could become something that steadies others too.',
      bridge: 'The Ten joins inheriting and handing on. The dogs rest under the archway, the house behind stands firm.',
    },
    image:
      'A stone archway is studded with ten gold coins. Beneath it two pale dogs lie contentedly in the shade. Through the arch you can see a courtyard with a round tower, an old house and an olive tree in a tub.',
  },
  page: {
    essence: 'A love of learning and a concrete first step.',
    keywords: 'Learning · Curiosity · First step',
    roles: {
      situation: 'A new skill or a practical project has caught your interest.',
      challenge: 'Too much planning can keep pushing the start further away.',
      impulse: 'Learn something new today, in a practical, hands-on way.',
      light: 'You approach new things with seriousness and delight. Your thoroughness pays off.',
      shadow: 'Always learning can be a way of never daring to apply it. What can you do already?',
      root: 'An early joy in trying things out and understanding them is still alive.',
      possibility: 'A small project could be the seed of something bigger.',
      bridge: 'The Page joins wonder and getting stuck in. The coin floats, but the meadow is real.',
    },
    image:
      'A single gold coin floats above a flowering spring meadow, casting a small shadow on the grass. Young trees stand on either side. Gentle green hills lie behind in the morning light.',
  },
  knight: {
    essence: 'Reliability, endurance and steady progress.',
    keywords: 'Reliability · Endurance · Thoroughness',
    roles: {
      situation: 'This task needs no sprint, only steady, dependable work.',
      challenge: 'Thoroughness can slide into sluggishness or rigidity.',
      impulse: 'Take one more calm step along your way today, without hurrying.',
      light: 'People can count on you. What you start, you finish.',
      shadow: 'Routine can grow so comfortable that every change feels like a disturbance. Where could you take a chance?',
      root: 'A time of persistent work has given you stamina.',
      possibility: 'Walking steadily on, you could end up further than the quick ones.',
      bridge: 'The Knight joins patience and purpose. The horse stands still, and the field is ploughed.',
    },
    image:
      'A heavy black horse with no rider stands calmly at the edge of a freshly ploughed field. A gold coin rests on its saddle, above a green saddle cloth. Old oaks line the field in the evening light.',
  },
  queen: {
    essence: 'Care that nourishes: warm, practical and grounded.',
    keywords: 'Nurture · Comfort · Groundedness',
    roles: {
      situation: 'Practical care for yourself and others is at the centre right now.',
      challenge: 'Looking after everyone makes it easy to forget your own garden.',
      impulse: 'Do something good for your body today, simple and practical.',
      light: 'You create places where others feel at ease. Your warmth is down to earth.',
      shadow: 'Caring can cover up control. Do you let others look after themselves as well?',
      root: 'Experiences of closeness and being cared for have sharpened your sense of what matters.',
      possibility: 'A home or a garden could become even more of a place of strength.',
      bridge: 'The Queen joins abundance and simplicity. The rabbit sits by the chair as if it belonged there.',
    },
    image:
      'A wooden garden chair with a pale cushion and a green pillow stands beneath an arch of pink roses. A gold coin lies on the seat. A brown rabbit sits in the grass beside it.',
  },
  king: {
    essence: 'Calm prosperity: success that stands on firm ground.',
    keywords: 'Prosperity · Dependability · Abundance',
    roles: {
      situation: 'Stability, responsibility and wise use of resources are called for.',
      challenge: 'Having a lot makes it easy to confuse worth with price.',
      impulse: 'Use what you have in a way that serves you and others in the long run.',
      light: 'You have built up stability and can share it generously.',
      shadow: 'Success can become the only yardstick. What do you value that cannot be counted?',
      root: 'Hard work, patience and experience have given you this firm footing.',
      possibility: 'What you have built could become a source for many.',
      bridge: 'The King joins wealth and generosity. The vine grows right over his throne.',
    },
    image:
      'A stone throne with a shell carved into its back is overgrown with vines and dark grapes. On the seat lie a gold coin and a short golden sceptre. In the distance a castle sits on a hill.',
  },
});
