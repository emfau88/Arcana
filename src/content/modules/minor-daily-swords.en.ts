/**
 * Module minor-daily-swords, English (KA6): the Swords, stage 2. Per card six theme messages, a
 * reflection question and a small ritual for the day. Heavy cards stay kind and without threat.
 * Rituals name only what everyone has: breath, paper, water, a window. Written on its own.
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('swords', {
  '01': {
    themes: {
      love: 'Clarity can create closeness. Say kindly today what you really think. One honest word clears more than many careful ones.',
      career: 'One clear thought gets you further than ten half-formed ones. Take time today to pin a problem down. The solution begins with the right question.',
      change: 'An insight can put everything in a new light. Let in what you see more clearly today. Truth is sometimes uncomfortable and still freeing.',
      balance: 'A clear head needs quiet. Tidy up your thoughts today by writing down what is on your mind.',
      creativity: 'Sharpen your idea until it becomes simple. Cut everything today that is not essential. Clarity is a kind of beauty too.',
      self: 'You may tell yourself the truth, kindly and clearly. What have you actually known for a long time? Today is a good day to admit it.',
    },
    reflection: 'Which truth do I already know that I can admit to myself today?',
    ritual: 'Write one single clear sentence about whatever is on your mind most right now. Read it aloud.',
  },
  '02': {
    themes: {
      love: 'Perhaps you are avoiding a decision so as not to hurt anyone. Listen to your feelings today, not only to your head.',
      career: 'Two options are evenly balanced. Gather the missing information today, then give yourself a deadline.',
      change: 'Standing still can be protection, but also paralysis. Take the cloth from your eyes and look openly at both paths.',
      balance: 'Constant weighing up never lets you rest. Give yourself a break from deciding today, and then one clear decision.',
      creativity: 'If you are torn between two ideas, try both on a small scale. Doing often decides more easily than thinking.',
      self: 'Not deciding is also a decision. Ask yourself today what you are protecting yourself from. The answer is a first step.',
    },
    reflection: 'What do I feel when I stop weighing things up for a moment?',
    ritual: 'Close your eyes for a minute, breathe calmly, then ask yourself which side feels lighter.',
  },
  '03': {
    themes: {
      love: 'Heartache needs room and time. Be gentle with yourself today, and talk to someone you trust.',
      career: 'Harsh feedback can sting. Take time to find the core of it, and let the rest go.',
      change: 'Some changes hurt before they bring relief. Allow yourself the pain without letting it decide for you.',
      balance: 'Sorrow wears you down. Treat yourself to something comforting today: a warm cup, some quiet, a familiar song.',
      creativity: 'What hurts is allowed to find a form. Write it down or draw it, just for yourself.',
      self: 'Your heart is vulnerable, and that is what makes it alive. Treat yourself today the way you would comfort someone dear to you.',
    },
    reflection: 'What does my heart need today to feel a little comforted?',
    ritual: 'Hold a warm cup in both hands, drink slowly, and let yourself simply be sad if that is how you feel.',
  },
  '04': {
    themes: {
      love: 'Relationships need rest too. A quiet evening together can connect you more than many words.',
      career: 'Recovery is part of good work. Plan a real break today in which you get nothing done.',
      change: 'After a turbulent time, stillness may settle in. Gather strength before you take the next step.',
      balance: 'Rest is not lost time. Lie down for a few minutes today and let your thoughts drift past.',
      creativity: 'Ideas ripen in silence. Let a project rest on purpose today, and look at it with fresh eyes tomorrow.',
      self: 'You may rest without having to earn it. Give yourself quiet today, with no justification at all.',
    },
    reflection: 'What do I most urgently need a break from today?',
    ritual: 'Lie flat on your back for five minutes, hands on your belly, and count your breaths up to twenty.',
  },
  '05': {
    themes: {
      love: 'Being right is not the same as staying close. Ask yourself today which matters more to you.',
      career: 'A conflict has left marks. Check whether a clearing conversation would achieve more than another win.',
      change: 'Not every fight has to be fought to the end. Let an old dispute rest on purpose today.',
      balance: 'Arguing costs strength, even when you win. Allow yourself peace today wherever it is possible.',
      creativity: 'Criticism can hurt. Take what helps you, and leave the rest lying on the beach.',
      self: 'You do not have to win every battle. Strength also shows in knowing when to stop.',
    },
    reflection: 'Which fight can I let go of today?',
    ritual: 'Write down what is annoying you right now, crumple the sheet, and drop it in the bin.',
  },
  '06': {
    themes: {
      love: 'Sometimes a relationship needs calmer water. Do something relaxing together today, leaving the difficult topics aside.',
      career: 'A transition is under way. Focus today on the next calm step, not on everything at once.',
      change: 'You are travelling towards a quieter shore. Consciously leave behind something you no longer want to carry.',
      balance: 'After restless times you are allowed to drift. Find a calm place today and linger there.',
      creativity: 'A change of scene can bring new thoughts. Work somewhere different today.',
      self: 'You may move on when a place no longer does you good. Ask yourself where you can breathe more freely today.',
    },
    reflection: 'What can I leave behind today so that I travel more lightly?',
    ritual: 'Let water run over your hands and imagine one worry flowing away with it.',
  },
  '07': {
    themes: {
      love: 'Honesty is the foundation of trust. Check today whether you are keeping quiet about something that wants to be said.',
      career: 'Clever strategy is fine, secrecy costs trust. Look today for a way that is open and still smart.',
      change: 'Not everything has to be solved alone. Ask for help instead of quietly muddling through.',
      balance: 'Secrets weigh heavy. Lighten your load today by saying something small honestly.',
      creativity: 'Let yourself be inspired, but give the whole thing your own signature. Authenticity makes a work strong.',
      self: 'Are you honest with yourself? Ask yourself today where you are kidding yourself.',
    },
    reflection: 'Where could I be more open today instead of acting in secret?',
    ritual: 'Write down one sentence you have not admitted to yourself so far, and read it silently.',
  },
  '08': {
    themes: {
      love: 'Perhaps you feel trapped in a situation. Ask yourself which small step would give you more freedom today.',
      career: 'Restrictions are sometimes less fixed than they look. Look today for a gap in the ring.',
      change: 'The way out often begins with a new thought. Question a belief that is holding you in place.',
      balance: 'Circling thoughts close you in. Break the loop on purpose today, with movement or a conversation.',
      creativity: 'Rules can create freedom or prevent it. Break one small self-made rule today.',
      self: 'You are freer than you feel right now. Name one step that is possible today, and take it.',
    },
    reflection: 'Which gap in the ring have I overlooked so far?',
    ritual: 'Walk slowly once through your room, and open a window or a door as wide as possible.',
  },
  '09': {
    themes: {
      love: 'Worries often grow bigger at night. Share one fear today with someone you trust.',
      career: 'Brooding solves no task. Write your worries down and plan one concrete step for one of them.',
      change: 'Fear of the new is only human. Ask yourself how much of it is real and how much imagined.',
      balance: 'Restful sleep begins in the evening. Put your phone away early today and allow yourself a quiet end to the day.',
      creativity: 'Fears can turn into pictures you are able to look at. Give one worry a shape on paper today.',
      self: 'You are not alone with your worries. Be as patient with yourself today as you would be with someone you love.',
    },
    reflection: 'Which of my worries is real today, and which is a picture in my head?',
    ritual: 'Before sleep, write each worry on its own slip of paper and put the slips in a drawer.',
  },
  '10': {
    themes: {
      love: 'When something has ended, it deserves to be mourned. Give yourself room today for farewell and comfort.',
      career: 'A chapter is closing. Acknowledge what is over, and gather strength for whatever comes after.',
      change: 'A low point can also be a turning point. Look today for where a first strip of light already shows.',
      balance: 'After an ending, rest is needed. Do not expect too much of yourself today, and be kind to yourself.',
      creativity: 'Some ideas have to die so that a new one can grow. Let go of something unfinished today.',
      self: 'You have come through hard times before. This time too is allowed to change. There is already light on the horizon.',
    },
    reflection: 'What is over, and what may begin anew now?',
    ritual: 'Tomorrow morning, look out of the window into the first light and say quietly to yourself: a new day.',
  },
  page: {
    themes: {
      love: 'Curiosity can bring a relationship to life. Ask an honest question today, and listen to the whole answer.',
      career: 'An alert mind spots what others miss. Question a routine today that nobody checks any more.',
      change: 'New thoughts need fresh air. Read, listen to or learn something today that widens your horizon.',
      balance: 'An alert mind needs breaks too. Switch deliberately today between thinking things over and switching off.',
      creativity: 'Collect questions instead of answers. One good question can open up a whole project.',
      self: 'Your alertness is a gift. Take care today to use it kindly, with others and with yourself.',
    },
    reflection: 'Which question do I finally want to ask today?',
    ritual: 'Open a window, breathe in the fresh air deeply, and then write down a question that is on your mind.',
  },
  knight: {
    themes: {
      love: 'Directness is honest, but not always gentle. Say what you mean today, and notice how it lands.',
      career: 'Quick action is called for today. Check the direction briefly, then press on with resolve.',
      change: 'When something is stuck, it takes determination. Give a clear push today.',
      balance: 'Speed needs a counterweight. After a fast day, allow yourself a calm evening.',
      creativity: 'Work fast and boldly today, without hesitating. Polishing can come later.',
      self: 'Your courage is a strength. Just make sure you do not run anyone over on the way, yourself included.',
    },
    reflection: 'Where do I need resolve today, and where tact?',
    ritual: 'Breathe in strongly through your nose and out through your mouth five times, then make one small decision.',
  },
  queen: {
    themes: {
      love: 'Clear words and a warm heart do not rule each other out. Say honestly today what you need.',
      career: 'Your clear view is valuable. Bring it into a conversation today, kindly and steadily.',
      change: 'Experience sharpens the eye. Use today what you learned from difficult times.',
      balance: 'Clarity needs softness too. Give yourself a moment today in which you need not judge anything.',
      creativity: 'Cut away what is superfluous. A clear expression often moves people more deeply than an ornate one.',
      self: 'You are not easily fooled, not even by yourself. Be honest and kind with yourself at the same time today.',
    },
    reflection: 'How can I be clear today without becoming hard?',
    ritual: 'Look up at the sky for a minute, as far as you can see, and let your gaze grow completely calm.',
  },
  king: {
    themes: {
      love: 'Fairness matters in relationships too. Hear both sides today, including your own.',
      career: 'A decision is waiting. Weigh the facts, then decide clearly and fairly.',
      change: 'Change needs clear rules. Decide today what you want to hold on to during this time.',
      balance: 'Head and heart can decide together. Give both a voice today.',
      creativity: 'Structure can carry creativity. Give your project a clear frame today.',
      self: 'You may be a fair judge of yourself. Assess yourself today as justly as you assess others.',
    },
    reflection: 'Which decision can I make clearly and fairly today?',
    ritual: 'Write down a decision with two reasons for it and two against, then underline your choice.',
  },
});
