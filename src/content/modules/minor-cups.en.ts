/**
 * Module minor-cups, English (KA3): the Cups, stage 1. Per card the essence, three keywords, the
 * eight spread roles and "What the picture shows". Meanings follow the Rider-Waite-Smith tradition,
 * the picture text describes this deck's painting: no people, only objects, places and traces.
 * Written on its own, not translated line by line from the German.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('cups', {
  '01': {
    essence: 'A heart that overflows, and the quiet start of a new closeness.',
    keywords: 'Feeling · Abundance · New start',
    roles: {
      situation: 'A feeling has just woken up and is looking for a way out into the world.',
      challenge: 'You may be holding back something that wants to flow.',
      impulse: 'Let an affection show, in a small way and with no conditions attached.',
      light: 'Your warmth has room to spill over. Giving without keeping count often feels like receiving.',
      shadow: 'An overflowing cup can also run dry. Make sure some of it stays with you.',
      root: 'A moment of real tenderness still echoes, one in which your heart opened wide.',
      possibility: 'A new bond could open, with someone, with something you love, or with yourself.',
      bridge: 'The Ace joins giving and receiving. Both rise from the same spring.',
    },
    image:
      'A wide golden bowl rests on a flat stone in the middle of a still pond. Five thin threads of water spill over its rim, and a white water lily opens beside it. The water keeps running, and the pond takes it in calmly.',
  },
  '02': {
    essence: 'Two hearts meeting as equals.',
    keywords: 'Bond · Mutuality · Closeness',
    roles: {
      situation: 'A connection is forming between you and someone or something, on equal footing.',
      challenge: 'Closeness takes two. Perhaps you give more than comes back, or the other way round.',
      impulse: 'Say plainly what this connection means to you, and listen just as plainly.',
      light: 'Mutual respect carries this meeting. Two whole people can join without giving themselves up.',
      shadow: 'Longing for harmony can blur differences that matter. Keep your own ground, even up close.',
      root: 'An earlier bond in which you felt truly seen shapes what you look for today.',
      possibility: 'A first step towards each other could grow into a partnership, at work or in life.',
      bridge: 'The Two of Cups joins closeness and independence. The vines intertwine, the cups stay two.',
    },
    image:
      'Two cups stand facing each other on a smooth stone by the shore, close but not touching. A vine climbs from either side, one with pink roses, one with white blossoms, and the two weave together in the air above. Behind them lie a calm lake and soft hills.',
  },
  '03': {
    essence: 'Shared joy, friendship and celebrating what has gone well.',
    keywords: 'Friendship · Celebration · Community',
    roles: {
      situation: 'Good company and good connections are carrying more right now than you could alone.',
      challenge: 'In the bustle of celebrating, what moves each of you can get lost.',
      impulse: 'Share something good with people who wish you well.',
      light: 'Joy grows when it is shared. Friendship gives you support and lightness at once.',
      shadow: 'Where there is only celebrating, some conversations never happen. Is something waiting under the good mood?',
      root: 'Things achieved together and old friendships form ground you can stand on.',
      possibility: 'A circle of people to laugh and plan with could widen.',
      bridge: 'The Three joins what is yours with what is shared. Each cup stays full, and still they stand rim to rim.',
    },
    image:
      'Three cups stand close together on a round stone table in an orchard, their rims almost touching. A loose wreath of grapes, pears and blossoms lies around them. Light falls through the leaves in patches, as on a warm late-summer day.',
  },
  '04': {
    essence: 'Withdrawal and weariness that cloud the view of something new on offer.',
    keywords: 'Withdrawal · Weariness · Reflection',
    roles: {
      situation: 'Something familiar has lost its charm, and you are pulling back inside.',
      challenge: 'Brooding over what is missing, you might let an offer drift past unnoticed.',
      impulse: 'Look up and check whether something is being held out to you that you overlooked.',
      light: 'Stepping back can be wise. A pause shows what truly nourishes you and what is only habit.',
      shadow: 'Reflection can harden into refusal that lets nothing new in. What would you see if you turned around?',
      root: 'A time of having had enough, or of disappointment, lies behind this reserve.',
      possibility: 'Something already on offer could bring a new taste to everyday life.',
      bridge: 'The Four joins retreat and openness. You may stay under your tree and still look up.',
    },
    image:
      'At the foot of an old tree, three cups stand in a row on the grass. A fourth hovers a little apart, borne on a glowing ribbon of mist as if it were being offered. A thin crescent moon hangs in the evening sky, and nothing in the scene is in a hurry.',
  },
  '05': {
    essence: 'Grief for what has spilled, and two cups still standing.',
    keywords: 'Loss · Grief · What remains',
    roles: {
      situation: 'Something has been lost or turned out differently, and it hurts.',
      challenge: 'Staring at what spilled can hide what is still there.',
      impulse: 'Give grief its room, then turn towards what has stayed.',
      light: 'Grief shows how much something meant to you. Letting it in is how it becomes bearable over time.',
      shadow: 'Regret can become a habit that keeps comfort out. What stands behind you that you have not looked at yet?',
      root: 'A loss or a letdown still lingers and colours the way you see things.',
      possibility: 'Across the bridge a path leads to a light that is already on. It begins whenever you are ready.',
      bridge: 'The Five joins farewell and moving on. The two may stand side by side.',
    },
    image:
      'On a dark riverbank, three cups lie tipped over in the foreground, their contents soaked into the earth. Two more stand upright and full a little further back. A small stone bridge crosses the river towards a distant, lit house.',
  },
  '06': {
    essence: 'Memory, childhood and the simple pleasure of giving.',
    keywords: 'Memory · Innocence · Kindness',
    roles: {
      situation: 'Memories come alive and tell of what once mattered to you.',
      challenge: 'The glow of the past can make the present look paler than it is.',
      impulse: 'Give something small for no reason, the way you used to.',
      light: 'A childlike joy lives in you that needs no reasons. It makes you open and kind.',
      shadow: 'Longing for the old days can become a place to hide. Which part of it belongs in today?',
      root: 'An early experience of safety and play still carries you.',
      possibility: 'An old friendship or a forgotten talent could find room again.',
      bridge: 'The Six joins the child you were with who you are now.',
    },
    image:
      'In an old, sunny courtyard, five cups line a low wall, each filled with small white star-shaped flowers. A sixth stands in front on a worn stone step. Vine leaves trail over the wall, and the light is as warm as an afternoon long ago.',
  },
  '07': {
    essence: 'Many tempting options, and the question of which one will hold.',
    keywords: 'Wishes · Choice · Daydream',
    roles: {
      situation: 'Many possibilities shine at once, and none of them has been chosen.',
      challenge: 'Dreaming of everything can delay the one decision you need.',
      impulse: 'Pick one option and test it with a single concrete step.',
      light: 'Your imagination is rich. It shows you how much could be.',
      shadow: 'Some of the glitter is only mist. Which of your wishes still look good in daylight?',
      root: 'A wish that stayed a dream for a long time plays into your options.',
      possibility: 'Once the mist thins, a choice that suits you could come clear.',
      bridge: 'The Seven joins dreaming and choosing. Only together do they make a wish real.',
    },
    image:
      'Seven cups float in a bank of cloud, four in the upper row and three below. Each holds something gleaming: a jewel, a laurel wreath, a tiny castle, a star, a rose, a pearl and a light beneath a veil. None of them has been chosen, and all of them beckon.',
  },
  '08': {
    essence: 'Walking away from what no longer fulfils, in search of deeper meaning.',
    keywords: 'Departure · Letting go · Search',
    roles: {
      situation: 'Something you built no longer fulfils you, even if it looks complete from outside.',
      challenge: 'Leaving is hard when so much effort went into what stays behind.',
      impulse: 'Allow yourself one step away to see what is missing.',
      light: 'You notice when something is no longer right. Being that honest with yourself takes courage.',
      shadow: 'Not every gap asks you to leave everything. Is the whole thing missing, or one particular piece?',
      root: 'A stretch of building a great deal has brought you to this point.',
      possibility: 'Out on the path between the hills, what you are really looking for could show itself.',
      bridge: 'The Eight joins gratitude for what was with the courage to move on.',
    },
    image:
      'Eight cups are stacked on a rocky shore, five below and three above, with a clear gap in the upper row. A narrow path leads away from them between dark hills. A slender crescent moon hangs overhead.',
  },
  '09': {
    essence: 'Contentment, enjoyment and the sense of a wish come true.',
    keywords: 'Contentment · Pleasure · Fulfilment',
    roles: {
      situation: 'Much is good just as it is, and you may enjoy it.',
      challenge: 'Contentment easily tips into smugness when it is mostly for show.',
      impulse: 'Take open delight in something you have done well.',
      light: 'You know what does you good and can allow yourself to have it. Enjoyment without guilt is a strength.',
      shadow: 'A full row can also be a front. Does what you show fulfil you when no one is looking?',
      root: 'Patience and earlier effort made this abundance possible.',
      possibility: 'A wish you have held for a long time could come within reach once you name it clearly.',
      bridge: 'The Nine joins enjoyment and gratitude. Giving thanks doubles the pleasure.',
    },
    image:
      'Nine cups stand side by side on a curved wooden shelf draped in deep blue cloth. An empty cushioned bench waits in front of it. Warm evening light casts the shadow of a window onto the wall.',
  },
  '10': {
    essence: 'Harmony, belonging and a home where the heart can rest.',
    keywords: 'Harmony · Family · Homecoming',
    roles: {
      situation: 'Belonging and a feeling of home shape where you stand.',
      challenge: 'The ideal of perfect happiness can create pressure where small frictions are simply part of life.',
      impulse: 'Spend time on purpose with the people who feel like home.',
      light: 'You know where you belong. That knowledge steadies you and makes you generous.',
      shadow: 'Peace at any price can push important talks aside. Where does your harmony need an honest word?',
      root: 'Experiences of family, friendship or community shape what home means to you.',
      possibility: 'After a restless time, a sense of arriving could grow.',
      bridge: 'The Ten joins your own happiness with that of others. The rainbow arches over everyone.',
    },
    image:
      'Ten cups hang in a clear arc across the sky, above a rainbow. Below lie a small house with a red roof, a winding river and green fields after rain. Everything in the picture speaks of coming home.',
  },
  page: {
    essence: 'A playful feeling, a hunch, or a tender message from the heart.',
    keywords: 'Curiosity · Feeling · Message',
    roles: {
      situation: 'A surprising feeling or idea turns up and wants to be taken seriously.',
      challenge: 'A tender feeling is easily brushed off as childish before it has had a chance to show itself.',
      impulse: 'Meet the unexpected with curiosity rather than judgement.',
      light: 'You are open to signs and moods. That receptiveness makes you creative.',
      shadow: 'Feelings that are only played at stay shallow. Where are you not quite taking your own feelings seriously?',
      root: 'An early delight in make-believe and play is still alive in you.',
      possibility: 'A small surprise, a fish in a cup, could show you a new way into your feelings.',
      bridge: 'The Page joins feeling and curiosity. It gets to know the heart by peering into it.',
    },
    image:
      'A cup stands on a wet stone at the edge of a restless sea. A small blue fish peeks out over its rim. A pale blue ribbon lies beside the cup, and the morning is fresh.',
  },
  knight: {
    essence: 'Following the heart: romance, ideals and a gentle setting out.',
    keywords: 'Romance · Ideals · Devotion',
    roles: {
      situation: 'An offer, an invitation or a feeling is urging you to follow your heart.',
      challenge: 'Ideals can be lovelier than the reality they meet.',
      impulse: 'Follow your feeling, but take the path one step at a time.',
      light: 'You meet the world with warmth and imagination. Your idealism can move others.',
      shadow: 'Searching only for the beautiful picture, it is easy to miss what is real. Are you in love with someone, or with an idea?',
      root: 'A dream of closeness or beauty has been with you for a long time.',
      possibility: 'An invitation of the heart could lead you to a river you do not know yet.',
      bridge: 'The Knight joins feeling and motion. It carries the cup without spilling a drop.',
    },
    image:
      'A calm white horse with no rider stands on the bank of a slow river, head slightly bowed, wearing a sea-blue saddle cloth. In front of it a cup rests on a stone. Hills lie in the distance, and silver light shines on the water.',
  },
  queen: {
    essence: 'Compassion, intuition and a caring that does not drown.',
    keywords: 'Compassion · Intuition · Shelter',
    roles: {
      situation: 'Emotional depth and empathy are needed right now, in you and around you.',
      challenge: 'Feeling everything alongside others makes it easy to lose your own edge.',
      impulse: 'Trust your sense of things and protect what is precious in you.',
      light: 'You can hold feelings without being swept away by them. Others find a safe place with you.',
      shadow: 'Caring becomes a burden when it never flows back. Who is looking after you right now?',
      root: 'Times when you were there for others have shaped your compassion.',
      possibility: 'Trusting your inner knowing could bring a quiet clarity.',
      bridge: 'The Queen joins openness and protection. Her cup has a lid, and that is a good thing.',
    },
    image:
      'An empty seat shaped like a scallop shell stands on a pebble beach right at the water. On its cushion rests an ornate cup, closed with a small domed lid. A folded pale blue cloth hangs over one armrest, and the sea is still.',
  },
  king: {
    essence: 'Feelings that run deep and are still carried with calm.',
    keywords: 'Calm · Maturity · Diplomacy',
    roles: {
      situation: 'A lot is moving around you, and emotional steadiness is called for.',
      challenge: 'Calm can turn into a mask behind which you push feelings away.',
      impulse: 'Stay calm without going cold, and say what moves you.',
      light: 'You can weather the waves without going under. Your quiet warmth builds trust.',
      shadow: 'Always keeping feelings under control can mean no longer letting them in. When did you last really feel something?',
      root: 'Stormy times taught you to hold firm when the water rises.',
      possibility: 'Your steadiness could grow into a role in which you guide others through rough water.',
      bridge: 'The King joins heart and mind. Cup and sceptre lie side by side on the same seat.',
    },
    image:
      'A plain stone seat stands on a flat rock surrounded by gently moving sea. On the seat lie a cup and a short sceptre topped with a lotus bud. Far out on the horizon a small sailing ship goes by.',
  },
});
