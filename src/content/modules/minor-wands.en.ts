/**
 * Module minor-wands, English (KA3): the Wands, stage 1. Per card the essence, three keywords, the
 * eight spread roles and "What the picture shows". Meanings follow the Rider-Waite-Smith tradition,
 * the picture text describes this deck's painting: no people, only objects, places and traces.
 * Written on its own, not translated line by line from the German.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('wands', {
  '01': {
    essence: 'A spark catching: the urge to begin something new.',
    keywords: 'Spark · Drive · Beginning',
    roles: {
      situation: 'An idea has caught fire and wants to get moving.',
      challenge: 'Enthusiasm fizzles out quickly when it never finds a first step.',
      impulse: 'Give your idea a small, visible shape today.',
      light: 'You carry a fresh energy that sets things rolling. Others can feel your momentum.',
      shadow: 'Not every spark has to become a blaze at once. Which idea is truly yours?',
      root: 'An old passion or an early dream lends this urge its strength.',
      possibility: 'A bold beginning could become a road that stays with you for a long time.',
      bridge: 'The Ace of Wands joins wanting and doing. The shoot can sprout because the wand stands in the ground.',
    },
    image:
      'A single wand stands upright on a grassy rise, fresh leaves sprouting at its tip. A few loose leaves spin away on the morning breeze. Far below, the sun rises over a valley where a river winds towards a castle on a hill.',
  },
  '02': {
    essence: 'The world in view, and the question of where your own road should lead.',
    keywords: 'Planning · Vision · Decision',
    roles: {
      situation: 'You stand somewhere safe, looking out at what could be.',
      challenge: 'Planning alone keeps you on the wall while the world outside waits.',
      impulse: 'Write down where you want to go, and choose one direction.',
      light: 'You think beyond tomorrow. That breadth of view helps you spend your strength wisely.',
      shadow: 'Safety can start to feel like a cage if you never step out of it. What keeps you behind the wall?',
      root: 'Something you have already achieved gives you ground for the next plan.',
      possibility: 'Choosing a bigger frame could open new horizons.',
      bridge: 'The Two joins keeping and setting out. One wand stays put, the other points beyond.',
    },
    image:
      'Two wands stand in brass holders on a stone parapet, a small globe on a stand between them. Beyond the wall the view opens over a bay, green slopes and distant mountains. Everything lies spread out like a map still waiting to be read.',
  },
  '03': {
    essence: 'Looking out: first plans are under way and the horizon is widening.',
    keywords: 'Outlook · Growth · Under way',
    roles: {
      situation: 'The first steps are taken, and now it shows what grows from them.',
      challenge: 'Waiting for results makes you restless while the ships are still at sea.',
      impulse: 'Notice what is already under way, and plan the next stretch.',
      light: 'You set something in motion and can see further than before. Trust in what you started brings calm.',
      shadow: 'Always watching the horizon can make you miss the moment you are needed. Where are you right now?',
      root: 'The courage of an earlier departure brought you to this cliff.',
      possibility: 'New contacts or paths across borders could open up.',
      bridge: 'The Three joins patience and the spirit of adventure. The wands stand firm while the ships sail.',
    },
    image:
      'Three wands stand at the edge of a high cliff above the sea, dry grass blowing around them. Out on the golden water, three ships sail towards the low sun. The coastline stretches far into the distance.',
  },
  '04': {
    essence: 'Arriving and celebrating: a feast of belonging and of what has been achieved.',
    keywords: 'Celebration · Stability · Home',
    roles: {
      situation: 'A stage is complete, and it is time to honour that together.',
      challenge: 'Eager to move on, you may cut the celebration short.',
      impulse: 'Invite someone to celebrate something that went well, big or small.',
      light: 'You have made yourself a safe place. From here you can be glad and breathe out.',
      shadow: 'A party can become a stage on which questions fall silent. Are you celebrating what is, or what ought to be?',
      root: 'Support from family, friends or a steady place has carried you this far.',
      possibility: 'A feeling of home could deepen, in a place or in a community.',
      bridge: 'The Four joins arriving and going on. The path through the gate stays open.',
    },
    image:
      'Four wands stand in pairs on a meadow, hung with garlands of vine leaves, grapes and white blossoms tied with red ribbons. A pale path runs between them towards a stone castle gate. The light is warm and festive.',
  },
  '05': {
    essence: 'Friction and rivalry: many forces testing themselves against each other.',
    keywords: 'Friction · Rivalry · Variety',
    roles: {
      situation: 'Different views and forces clash, with no clear direction yet.',
      challenge: 'In the scramble for your own position, the shared goal easily gets lost.',
      impulse: 'State your view clearly, and hear another one out to the end.',
      light: 'Friction can strike sparks that move everyone forward. You enjoy a good contest.',
      shadow: 'Rivalry quickly turns into arguing for its own sake. What is it really about for you?',
      root: 'Earlier disputes taught you to stand up for your ideas.',
      possibility: 'Once the wands fall into line, the muddle could become a shared strength.',
      bridge: 'The Five joins stubbornness and teamwork. Each wand props up another.',
    },
    image:
      'Five wands stand at all angles on a dusty, dry plain, leaning on and wedged against each other. None of them sets the direction. Pale clouds drift across the sky, and dust hangs in the air.',
  },
  '06': {
    essence: 'Recognition: a success that is seen.',
    keywords: 'Success · Recognition · Confidence',
    roles: {
      situation: 'Your effort is paying off, and others are noticing.',
      challenge: 'Praise from outside can start to matter more than your own joy in the work.',
      impulse: 'Accept recognition without playing it down.',
      light: 'You can be proud of what you have achieved. Confidence suits you.',
      shadow: 'Working only for the wreath means always needing the next one. What would you do if nobody were watching?',
      root: 'Perseverance and earlier wins gave you this self-belief.',
      possibility: 'One success could open the door to a bigger task.',
      bridge: 'The Six joins personal success and the shared road. The other wands line the path.',
    },
    image:
      'A tall wand stands in the middle of a sunny path, crowned with a laurel wreath and a red ribbon fluttering in the wind. Five smaller wands line the path behind it like a guard of honour. The hills glow in the evening light.',
  },
  '07': {
    essence: 'Holding your ground: defending your place, even against many.',
    keywords: 'Steadfastness · Courage · Standing firm',
    roles: {
      situation: 'You are defending a position, and pressure is coming from below.',
      challenge: 'Constant defence drains your strength and breeds suspicion.',
      impulse: 'Work out which position really matters to you, and hold that one.',
      light: 'You have the courage to stand up for what you believe. Your place is worth it.',
      shadow: 'Not every approaching wand is an attack. Where are you defending yourself when nobody is fighting?',
      root: 'A hard-won success brought you to this high ground.',
      possibility: 'Holding firm could earn you respect and a deeper inner steadiness.',
      bridge: 'The Seven joins firmness and openness. One wand stands on top, and the rock carries it.',
    },
    image:
      'A single wand stands on the summit of a rock. Six others rise towards it from both sides of the slope, slanted and unsettled. Dark clouds race across a violet sky, and the grass bends in the wind.',
  },
  '08': {
    essence: 'Swift motion: things gather speed, messages fly.',
    keywords: 'Speed · Motion · News',
    roles: {
      situation: 'A lot is moving at once, faster than expected.',
      challenge: 'In the rush, it is easy to lose the overview.',
      impulse: 'Use the tailwind and respond to what is arriving right now.',
      light: 'When everything flows, you can get a great deal done. Your resolve carries far.',
      shadow: 'Speed can be a way of not thinking. Where are your wands actually flying?',
      root: 'Long preparation is now releasing itself as movement.',
      possibility: 'An obstacle that has been there for a long time could suddenly give way.',
      bridge: 'The Eight joins direction and momentum. All the wands fly in parallel, which is why they carry so far.',
    },
    image:
      'Eight wands fly in parallel at a slant across a wide sky, all heading the same way. Beneath them lies green country with a river and distant hills. The air is clear, and nothing holds them back.',
  },
  '09': {
    essence: 'Watchful and worn, yet ready to hold out once more.',
    keywords: 'Endurance · Vigilance · Boundary',
    roles: {
      situation: 'You have come through a great deal and are still on your guard.',
      challenge: 'Old wounds can make you more cautious than the situation calls for.',
      impulse: 'Protect what matters to you, and give yourself a breather.',
      light: 'Your stamina is remarkable. You are still standing, and that counts.',
      shadow: 'Vigilance can harden into a permanent stance that no longer knows rest. What are you guarding against right now?',
      root: 'Earlier struggles taught you to know your limits and keep them.',
      possibility: 'With your goal clearly in sight, the last stretch could feel lighter.',
      bridge: 'The Nine joins strength and vulnerability. The bandaged wand belongs to the row as well.',
    },
    image:
      'Eight wands stand upright in a row like a fence. In front of them a ninth leans at an angle in the grass, a pale bandage wound around its shaft. The dusk lies violet over the land.',
  },
  '10': {
    essence: 'A heavy load, nearly at its destination.',
    keywords: 'Burden · Responsibility · Goal',
    roles: {
      situation: 'You are carrying a lot, perhaps more than is yours to carry.',
      challenge: 'Under the load you lose sight of the goal, and of help.',
      impulse: 'Put one task down, or hand it on.',
      light: 'You are willing to shoulder responsibility. The goal is closer than it feels.',
      shadow: 'Carrying everything alone can be a way of refusing help. Which part of this load is not yours at all?',
      root: 'An earlier success brought duties with it, and they have piled up.',
      possibility: 'As the bundle grows lighter, new joy in your path could appear.',
      bridge: 'The Ten joins responsibility and relief. The path leads to a house with a light on.',
    },
    image:
      'A bundle of ten wands, tightly bound with rope, lies across a dirt track. The track climbs on up the hill to a village where one window glows. Dusk has already fallen.',
  },
  page: {
    essence: 'Wanderlust, curiosity and the message of a new idea.',
    keywords: 'Curiosity · Discovery · Enthusiasm',
    roles: {
      situation: 'An exciting idea turns up and tempts you to go exploring.',
      challenge: 'Plenty of beginnings, little follow-through: the enthusiasm jumps on quickly.',
      impulse: 'Try something new, just to see what happens.',
      light: 'Your curiosity is catching. You walk towards the unknown instead of backing away.',
      shadow: 'Always starting over spares you the question of staying power. Which idea deserves your loyalty?',
      root: 'An early love of discovery still drives you.',
      possibility: 'A message or a sudden idea could take you somewhere you never planned to go.',
      bridge: 'The Page joins wanderlust and first steps. Hat and cloak are already waiting.',
    },
    image:
      'A wand is planted in a wide expanse of sand. A feathered hat hangs from its tip, and an orange cloak is wrapped around the shaft, flapping in the wind. Dunes roll away towards distant mountains.',
  },
  knight: {
    essence: 'Bold, impetuous and full of drive: setting off at a gallop.',
    keywords: 'Drive · Daring · Impulse',
    roles: {
      situation: 'Energy and impatience are pushing forward, and a departure is in the air.',
      challenge: 'At full gallop, planning and consideration are easily left in the dust.',
      impulse: 'Put your momentum into one thing and move it a good way forward.',
      light: 'You have fire and nerve, and others get swept along.',
      shadow: 'Impetuousness can be running away dressed up as adventure. Are you racing towards something or away from it?',
      root: 'A time full of movement and risk trained your courage.',
      possibility: 'A bold step could set a journey or a change in motion.',
      bridge: 'The Knight joins passion and direction. The wand is strapped firmly to the saddle.',
    },
    image:
      'A chestnut horse with no rider gallops across a dry plain, kicking up dust. Its mane streams out, and its saddle cloth bears a pattern like flames. A leafing wand is strapped to the saddle.',
  },
  queen: {
    essence: 'Warm presence, self-assurance and lively strength.',
    keywords: 'Radiance · Confidence · Warmth',
    roles: {
      situation: 'Your warmth and energy are needed right now, and they are being seen.',
      challenge: 'Shining all the time leaves little room for shade.',
      impulse: 'Show yourself as you are, fire and all.',
      light: 'You can inspire others and look after them at the same time. Your confidence feels welcoming.',
      shadow: 'Wanting to be the centre of attention can make others seem small. Who gets your light today?',
      root: 'Living independently gave you your self-assurance.',
      possibility: 'If you let yourself be seen, people who share your fire could come your way.',
      bridge: 'The Queen joins warmth and independence. The cat sits before the chair, alert and free.',
    },
    image:
      'A carved wooden chair with a pale cushion stands among tall sunflowers. A leafing wand leans against its armrest. In front of it a black cat sits on the sunny paving stones, looking attentively to one side.',
  },
  king: {
    essence: 'Vision and leadership: fire with a direction.',
    keywords: 'Vision · Leadership · Enterprise',
    roles: {
      situation: 'A clear vision and the strength to carry it out are called for.',
      challenge: 'Big plans become a burden when nobody is brought along.',
      impulse: 'Give one idea a direction, and invite others to come with you.',
      light: 'You see the bigger picture and dare to lead the way. Others are glad to follow.',
      shadow: 'Leadership can tip into impatience when others move more slowly. Where could you give someone more time?',
      root: 'Experience with risk and responsibility has sharpened your view.',
      possibility: 'Your vision could grow into a venture that inspires others.',
      bridge: 'The King joins fire and constancy. The salamander rests on the stone, the wand stands ready.',
    },
    image:
      'A massive wooden throne stands on broad stone steps in sunny, rolling country. A golden circlet lies on the seat, and a leafing wand leans against the armrest. On the top step a small salamander basks in the sun.',
  },
});
