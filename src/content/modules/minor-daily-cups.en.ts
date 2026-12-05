/**
 * Module minor-daily-cups, English (KA6): the Cups, stage 2. Per card six theme messages, a
 * reflection question and a small ritual for the day, as for the major arcana. Rituals name only
 * what everyone has: breath, paper, water, a window, a few steps. Written on its own.
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('cups', {
  '01': {
    themes: {
      love: 'A feeling wants to be shown, not explained first. One small gesture of affection is plenty today. What comes from a full heart needs no justification.',
      career: 'Enjoying your work is not a luxury but fuel. Notice today which task truly moves you. There is more strength there than you might think.',
      change: 'A new beginning often starts in the heart long before anyone can see it. Notice what you are longing for. That longing points somewhere.',
      balance: 'Giving a lot means you need something flowing in as well. Treat yourself today to something that fills you up. A full cup spills over more easily than an empty one.',
      creativity: 'Let a feeling flow into something you make. It does not have to be beautiful, only honest. That is how emotion turns into expression.',
      self: 'You may treat yourself as kindly as someone you love. Speak warmly to yourself once today. The heart is listening.',
    },
    reflection: 'What would I give away today if I could give without keeping count?',
    ritual: 'Fill a glass with water to the brim, drink it slowly, and think of something that makes your heart feel wide.',
  },
  '02': {
    themes: {
      love: 'Closeness works where both are seen. Ask today instead of assuming. An honest conversation as equals does more than any grand gesture.',
      career: 'Good teamwork starts with mutual respect. Acknowledge today what someone else brings. Partnership grows where both give something.',
      change: 'You do not have to carry a change alone. Find someone to talk the next step through with. Shared roads are easier to walk.',
      balance: 'Balance comes from exchange. Check today whether giving and taking are even in one of your connections. Small adjustments are often enough.',
      creativity: 'When two ideas meet, a third can emerge. Combine two things today that have so far been kept apart. Something new is born in between.',
      self: 'The most important connection is the one with yourself. Listen today to what you feel, and take it seriously. You are your own counterpart.',
    },
    reflection: 'Which connection in my life would I like to tend more consciously today?',
    ritual: 'Place both hands on your heart, take three calm breaths, and think of an encounter you are grateful for.',
  },
  '03': {
    themes: {
      love: 'Joy that is shared brings people together. Plan something light today with someone close to you. Laughter is a kind of closeness too.',
      career: 'Shared successes deserve shared recognition. Tell someone today what you appreciate about working together. A good atmosphere carries you through hard stretches.',
      change: 'Friendships steady you when much is in motion. Get in touch with someone who has been with you for a long time. Familiar voices give courage.',
      balance: 'Not everything has to be serious. Allow yourself a light moment with others today. Company can refill what work drains.',
      creativity: 'Ideas grow in conversation. Share a notion today with people you trust. Their delight can give your idea wings.',
      self: 'You belong, just as you are. Remember a circle where you feel at ease. Belonging begins with feeling welcome.',
    },
    reflection: 'Who would I like to share something lovely with today?',
    ritual: 'Write down the names of three people who do you good, and send one of them a short hello.',
  },
  '04': {
    themes: {
      love: 'Perhaps some things in your relationships feel flat right now. Check whether you are overlooking what is being offered. Sometimes a fresh look at the familiar is enough.',
      career: 'When a task bores you, it is worth asking why. Perhaps an opportunity is right in front of you. Lift your eyes on purpose today.',
      change: 'Withdrawing can be a form of preparation. Take time to think, but do not shut yourself away. What is new needs an open hand.',
      balance: 'Having had enough is a signal too. Perhaps you need less right now, not more. Give yourself a conscious break from noise and input today.',
      creativity: 'Creative lulls are part of the process. Instead of forcing it, look around: what is already waiting that you have ignored? Inspiration often arrives from the side.',
      self: 'Dissatisfaction can be a signpost. Ask yourself honestly what is really missing. The answer may be smaller and closer than you thought.',
    },
    reflection: 'What is being offered to me right now that I have not noticed yet?',
    ritual: 'Sit by a window for two minutes and silently name five things you had not noticed before.',
  },
  '05': {
    themes: {
      love: 'Disappointment hurts and deserves to be felt. Give yourself time before you judge. And look, too, at what still holds between you.',
      career: 'A setback is not a verdict on your worth. Acknowledge what did not work, and then what remains. From there you can build again.',
      change: 'Every change involves a farewell. Grieve what is over without getting lost in it. Behind you, two full cups are still standing.',
      balance: 'Grief needs room, and it needs breaks. Allow yourself a moment today in which you can simply feel all right. Both can exist side by side.',
      creativity: 'Pain can be turned into expression. Write, draw or sing what moves you. What is given form becomes easier to carry.',
      self: 'Be especially gentle with yourself today. Loss shows how deeply you can feel. That is not weakness but depth.',
    },
    reflection: 'What has stayed with me, even though something was lost?',
    ritual: 'On one side of a sheet write what you are grieving, on the other what you still have. Put it down with the second side facing up.',
  },
  '06': {
    themes: {
      love: 'Memories of good moments can strengthen a bond. Share a memory you have in common today. Familiarity grows from a shared story.',
      career: 'What delighted you long ago can offer direction now. Recall an activity that thrilled you as a youngster. It may hold a clue.',
      change: 'Before you move on, look back at what shaped you. Take along what did you good. The rest can stay where it is.',
      balance: 'Simple pleasures often refill you the most. Treat yourself today to something that reminds you of carefree times. Childlike joy knows no duty.',
      creativity: 'Play without a goal can be the start of something new. Try something today the way you used to, purely out of curiosity. Results are beside the point.',
      self: 'The child you once were is still there. Ask what that part of you would need today. A little care for it goes a long way.',
    },
    reflection: 'Which memory would I like to bring consciously into my life today?',
    ritual: 'Give someone something small today for no reason at all: a flower, a smile or a kind word.',
  },
  '07': {
    themes: {
      love: 'Wishes and reality are allowed to meet. Ask yourself whether you are seeing someone as they are or a picture you have made. What is real is often lovelier than what is dreamed.',
      career: 'Too many options can paralyse. Pick one today and take a small, concrete step. That is how you find out what holds.',
      change: 'Not every door has to be opened. Decide which possibility suits you, and let the others go. Clarity sets you free.',
      balance: 'Daydreams are restful as long as they do not replace everything else. Allow yourself a reverie, then come back on purpose. Both have their place.',
      creativity: 'Your imagination is a treasure. Gather ideas today without judging them, then choose one. Choosing is what brings it to life.',
      self: 'What do you really want, beyond glitter and expectation? Take time for that question today. Honest wishes tend to be quieter.',
    },
    reflection: 'Which of my wishes still holds up in daylight?',
    ritual: 'Write seven wishes on a slip of paper, cross out six, and pin the last one up where you can see it.',
  },
  '08': {
    themes: {
      love: 'Sometimes a relationship needs an honest look at what is missing. Name what no longer fulfils you, without blame. Honesty can create closeness too.',
      career: 'If a task leaves you empty, you are allowed to ask for more meaning. That need not mean leaving straight away. Admitting it is the first step.',
      change: 'Walking away can be brave. Let yourself leave the familiar behind when it no longer nourishes you. The path reveals itself as you walk.',
      balance: 'Staying too long where it feels empty drains your strength. Give yourself some distance today from something that wears you out. Distance clears the view.',
      creativity: 'An old project is allowed to rest. Perhaps something new is calling. Follow your curiosity, even if it leads you away.',
      self: 'You are allowed to grow, even beyond what you have built. Ask yourself what you are really looking for. The search itself has value.',
    },
    reflection: 'What no longer fulfils me, even though it looks complete from the outside?',
    ritual: 'Walk a few steps in a direction you would not usually take, and notice how it feels.',
  },
  '09': {
    themes: {
      love: 'Enjoy what is good in your relationships. Say out loud today what you are grateful for. Contentment is catching.',
      career: 'You have achieved something, and that deserves celebrating. Allow yourself a moment of pride today. Recognition starts with you.',
      change: 'Even in times of change there are moments of fulfilment. Hold on to one of them today. It gives you strength for what lies ahead.',
      balance: 'Pleasure is not a luxury but nourishment. Treat yourself today to something you truly enjoy, without guilt. The heart needs celebrations too.',
      creativity: 'Be proud of something you have made. Show it to someone, or look at it yourself in peace. Appreciation feeds the next idea.',
      self: 'You may be content with yourself. Name three things you have done well. Fulfilment grows when it is noticed.',
    },
    reflection: 'What am I wholeheartedly grateful for today?',
    ritual: 'Prepare something you love to eat or drink, and enjoy it fully, with no distractions.',
  },
  '10': {
    themes: {
      love: 'A sense of shelter grows from many small moments. Give your full attention today to someone who belongs to your home. That is the real wealth.',
      career: 'A good place to work feels a little like home. Do something today to make the atmosphere friendlier. Harmony spreads.',
      change: 'Even after a change, you can arrive. Ask yourself what gives you a sense of home. You can build on that.',
      balance: 'Harmony does not require perfection. Allow small frictions today without calling the whole into question. Peace can bear more than you might expect.',
      creativity: 'Make something today for a place or for people who matter to you. Creativity can be a gift to those you live among.',
      self: 'Home is also a feeling inside you. Sense today where you feel you have arrived within yourself. Much becomes easier from there.',
    },
    reflection: 'What gives me the feeling that I have arrived?',
    ritual: 'Make one spot in your home a little more beautiful today, with a flower, some order or some light.',
  },
  page: {
    themes: {
      love: 'A tender feeling deserves some room. Say or show something loving today, even if it feels playful. Lightness opens hearts.',
      career: 'An unusual idea deserves a second look. Take a spontaneous thought seriously today and write it down. More could come of it.',
      change: 'Sometimes change begins with wonder. Let something surprise you today instead of planning everything. Curiosity keeps you flexible.',
      balance: 'Play is rest. Allow yourself something silly or dreamy today. The heart breathes easier when it does not always have to be sensible.',
      creativity: 'Your imagination sends messages. Listen closely today when an image or a tune comes to mind. Catch it before it slips away.',
      self: 'Your feelings are messengers. Ask today what a mood is trying to tell you. Usually there is something kind in it.',
    },
    reflection: 'Which quiet feeling would like me to notice it today?',
    ritual: 'Look into a glass of water or at a stretch of water for a minute, and note the first image that comes to mind.',
  },
  knight: {
    themes: {
      love: 'Romance is welcome, especially today. Make a loving gesture that comes from the heart. And stay open to the real person, not only the picture.',
      career: 'Throw yourself into a task that inspires you. Just check that ideals and possibilities fit together. Heart and plan belong side by side.',
      change: 'An invitation from the heart can be the start of a new path. Take it seriously, but go one step at a time. Gentle departures carry far.',
      balance: 'Being swept away feels good as long as you can still feel the ground. Enjoy something beautiful today, then return to everyday life on purpose. Both nourish you.',
      creativity: 'Let beauty guide you today. Follow an idea because it moves you, not because it is useful. The heart knows its way.',
      self: 'Your ideals say a lot about you. Ask yourself which of them you would like to move a little closer to today. Small deeds count.',
    },
    reflection: 'Which invitation from my heart would I like to follow today?',
    ritual: 'Write a short, loving sentence on a slip of paper and leave it where it greets you in the morning.',
  },
  queen: {
    themes: {
      love: 'Compassion is a gift when it includes you as well. Be attentive to others today without losing yourself. Care needs boundaries to hold.',
      career: 'Your empathy is a strength at work. Use it deliberately today, perhaps in a difficult conversation. And take a break afterwards.',
      change: 'In times of change, listen to your intuition. It often knows more than you can explain. Trust it one step of the way.',
      balance: 'Catching a lot means you must be allowed to let go too. Ask yourself today who looks after you. Accept help when you need it.',
      creativity: 'Your intuition is a spring. Let something take shape today without thinking, and only look at it afterwards. Feeling has forms of its own.',
      self: 'You may treat yourself as lovingly as the people you care for. Give yourself a moment of undivided care today.',
    },
    reflection: 'What does my intuition tell me today when I listen to it?',
    ritual: 'Wash your hands slowly in warm water, and imagine letting go of whatever is not yours to carry.',
  },
  king: {
    themes: {
      love: 'Calm in matters of the heart builds trust. Meet a difficult mood with composure today, without talking it away. A calm heart stays warm.',
      career: 'Composure is a leadership quality. Stay calm today when others are agitated, and listen. Your level head carries weight.',
      change: 'Waves come and go. Hold on today to what keeps you steady inside. Then you need not move with every swell.',
      balance: 'Holding feelings does not mean pushing them down. Allow yourself to feel something today, and stay with yourself as you do. That is real composure.',
      creativity: 'Deep feelings need a steady hand to find their form. Give shape to an emotion today, without rushing. Maturity shows in clarity.',
      self: 'You can be strong and still feel. Take a quiet moment today to sense what moves you. Heart and mind can work hand in hand.',
    },
    reflection: 'How can I stay calm today without closing myself off?',
    ritual: 'Breathe so slowly that each breath comes and goes like a wave, ten times in a row.',
  },
});
