/**
 * Module minor-daily-wands, English (KA6): the Wands, stage 2. Per card six theme messages, a
 * reflection question and a small ritual for the day. Rituals name only what everyone has (the
 * daily module also avoids the word for the element of the Wands, see FORBIDDEN_RITUAL).
 * Written on its own.
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('wands', {
  '01': {
    themes: {
      love: 'A new spark may light up today. Show someone your enthusiasm instead of holding it back. Aliveness is attractive.',
      career: 'A fresh idea deserves a first step. Make something visible today instead of only thinking about it. Starting is half the strength.',
      change: 'Change begins with an impulse. Notice what is driving you right now, and follow it a little way. Movement creates movement.',
      balance: 'Lots of energy needs a direction too. Choose one thing today to pour your strength into. The rest can wait.',
      creativity: 'The first idea is often the liveliest. Catch it today before your head talks it to pieces. A sketch on scrap paper will do.',
      self: 'There is more drive in you than you sometimes believe. Remember something that used to thrill you. That spark is still there.',
    },
    reflection: 'If I am honest, what is my heart burning for today?',
    ritual: 'Stand up, stretch your arms high, and breathe out hard three times. Then write down the first idea that comes.',
  },
  '02': {
    themes: {
      love: 'What do you actually want from a connection? Take time today to name it clearly. Knowing your direction makes it possible to share it.',
      career: 'Before you set off, look at the map. Think today about where your next step at work should lead. A clear goal saves detours.',
      change: 'Between the familiar and the new lies a decision. Weigh it up, but do not sit on the wall too long. At some point looking may turn into a step.',
      balance: 'Planning brings calm when it leads to a decision. Write down today what matters to you, and cross out what does not.',
      creativity: 'Big projects start with a sketch. Picture today how your project might look a year from now. That image gives direction.',
      self: 'You have already achieved a lot. From here you can look further. Ask yourself which horizon is calling you right now.',
    },
    reflection: 'Which direction would I choose if I stopped hiding behind safety?',
    ritual: 'Draw a circle on a sheet for where you are now and an arrow to where you want to go. Write one word at its tip.',
  },
  '03': {
    themes: {
      love: 'Give a connection room to unfold. Not everything has to be settled today. Trust grows with a wide view.',
      career: 'What you set in motion is under way. Check today what is already coming back, and plan the next stretch. Patience and foresight belong together.',
      change: 'You are standing on a threshold and can already see further. Let the view encourage you. The first part of the road is behind you.',
      balance: 'Waiting can drain you or give you peace. Choose peace today, and trust what you have set going.',
      creativity: 'Show what you have started, even if it is not finished. Feedback from outside can open new paths. Share a work in progress today.',
      self: 'You can be proud of the courage with which you set out. Look back once today, then forward. Both give strength.',
    },
    reflection: 'What have I already set in motion that deserves more credit?',
    ritual: 'Look as far into the distance as your window allows for one minute, breathing calmly.',
  },
  '04': {
    themes: {
      love: 'Celebrate something you share today, however small. Shared joy creates a sense of shelter. A lovingly laid table can be enough.',
      career: 'A milestone has been reached. Give yourself and others a moment of recognition today. Celebrating renews your strength.',
      change: 'Even in the middle of change there are places where you can arrive. Find one today and rest there.',
      balance: 'A steady foundation makes lightness possible. Look today at what holds you up, and say thank you for it.',
      creativity: 'Decorate something. A room, a table or a page in your notebook may turn festive today. Joy is a kind of design too.',
      self: 'You are allowed to feel at home, in your life and in yourself. Name a place today where you can be entirely you.',
    },
    reflection: 'What would I like to celebrate today, and with whom?',
    ritual: 'Put a flower, a twig or something green where your eyes often fall on it today.',
  },
  '05': {
    themes: {
      love: 'Friction is part of any living relationship. Argue fairly today and really listen to each other. Differences can exist without anyone losing.',
      career: 'Many opinions are colliding. State your view clearly, then look for common ground. Competition can lift everyone as long as it stays fair.',
      change: 'Where things are jumbled, something new sometimes emerges. Bear the chaos for a moment today before you sort it.',
      balance: 'Not every dispute needs your energy. Choose today what you want to stand up for, and let the rest go.',
      creativity: 'Let different ideas compete. The struggle can produce something better than any one of them alone.',
      self: 'Inner voices can contradict each other. Listen to each of them briefly today without deciding at once. Clarity comes from listening.',
    },
    reflection: 'Which argument is worth my energy, and which is not?',
    ritual: 'Write down two opposing thoughts that are on your mind, and next to them a third that connects them.',
  },
  '06': {
    themes: {
      love: 'Appreciation does a relationship good. Tell someone today what you admire about them. Being seen strengthens you both.',
      career: 'Your effort is becoming visible. Accept praise today without playing it down. Success is allowed to feel good.',
      change: 'A step that went well gives courage for the next. Recall a win today that carried you.',
      balance: 'Success needs modesty too. Enjoy what you have achieved, and think of those who supported you.',
      creativity: 'Show something today that turned out well. Your work deserves an audience, even a small one.',
      self: 'You may acknowledge yourself. Give yourself an inner pat on the back today for something you managed.',
    },
    reflection: 'Which success can I give myself credit for today?',
    ritual: 'Write one sentence that begins with “I managed to …” and read it aloud to yourself.',
  },
  '07': {
    themes: {
      love: 'Stand by what matters to you in a relationship. Clear boundaries build trust. You are allowed to hold your place.',
      career: 'Headwind shows that you are moving something. Keep to your convictions today, but check whether every fight is necessary.',
      change: 'Change sometimes stirs up resistance. Hold on to what truly matters to you. The rest you can let go.',
      balance: 'Constant defence is exhausting. Give yourself a moment today in which you have nothing to prove.',
      creativity: 'Your idea is allowed to differ from everyone else’s. Defend it today against your inner critic.',
      self: 'You are standing on solid ground. Remember why you are standing there. Self-assurance is also a choice.',
    },
    reflection: 'What is worth standing firm for today?',
    ritual: 'Stand barefoot with both feet planted on the floor, and feel for a minute how it carries you.',
  },
  '08': {
    themes: {
      love: 'A message can move a lot today. Write to someone you are thinking of, without hesitating for long.',
      career: 'Things are picking up speed. Use the momentum and get done today what has been lying around for ages.',
      change: 'When something suddenly speeds up, you may go along with it. Trust the pace, but keep the direction in view.',
      balance: 'High speed needs pauses. Plan small stops today on purpose so you do not run out of breath.',
      creativity: 'Ideas are flying fast today. Catch them, note them down, sort them later. Now is the time for gathering.',
      self: 'You are in motion, and that is good. Ask yourself now and then whether you are still heading where you want to go.',
    },
    reflection: 'What is finally allowed to get moving today?',
    ritual: 'Do one small thing today that has been waiting a long time, in one go and without interruption.',
  },
  '09': {
    themes: {
      love: 'Old hurts can make you cautious. Allow yourself today to offer a little trust without giving up your boundaries.',
      career: 'You have already come through a great deal. Hold out a little longer, but get support wherever you can.',
      change: 'The last stretch is often the hardest. Remind yourself how far you have already come.',
      balance: 'Vigilance is good, constant tension is not. Give yourself a real breather today in which you need not be on guard.',
      creativity: 'Move an unfinished project one step forward today, even if your strength is low. A small step counts.',
      self: 'Your stamina is admirable. Be proud today that you are still standing, and treat yourself with care.',
    },
    reflection: 'Where can I loosen my guard a little today?',
    ritual: 'Place a hand on a part of your body that feels tired, and breathe calmly into it five times.',
  },
  '10': {
    themes: {
      love: 'You do not have to carry every burden in a relationship alone. Speak up today about what is getting too much.',
      career: 'You carry a lot of responsibility. Check today which task you could hand over or postpone.',
      change: 'Before something new can come, the old is allowed to grow lighter. Put down one duty on purpose today.',
      balance: 'Less is sometimes more. Cross one item off your list today, without guilt.',
      creativity: 'An overloaded project smothers the joy. Simplify something today so that it can breathe again.',
      self: 'You do not have to manage everything alone. Ask for help today, even if it feels unfamiliar.',
    },
    reflection: 'Which burden is not actually mine to carry?',
    ritual: 'Write down everything you are carrying right now, and cross out one thing you may put down today.',
  },
  page: {
    themes: {
      love: 'Curiosity keeps a connection alive. Ask someone something today that you have never asked before.',
      career: 'A new idea wants trying out. Try something unfamiliar today, just to learn.',
      change: 'Adventures start small. Take a new route today, eat something new, or talk to someone new.',
      balance: 'Enthusiasm gives strength as long as it does not overwhelm. Choose one new thing today and stay with it.',
      creativity: 'Play with an idea, without pressure. The joy of discovery matters more than the result.',
      self: 'You are someone who loves to discover. Give yourself a small adventure today that belongs only to you.',
    },
    reflection: 'What would I like to try for the very first time today?',
    ritual: 'Walk part of a route today that you have never taken, and look out for one thing that surprises you.',
  },
  knight: {
    themes: {
      love: 'Passion is allowed to show. Surprise someone today with a spontaneous gesture, but pay attention to how it lands.',
      career: 'Your drive is an asset today. Tackle a task boldly, and plan briefly before you charge ahead.',
      change: 'A departure is in the air. Use the momentum, but run towards something rather than away from something.',
      balance: 'A lot of energy wants out. Move your body vigorously today so that impatience does not turn into restlessness.',
      creativity: 'Let your momentum carry you today. Make something in one go, and revise it later.',
      self: 'Courage suits you. Ask yourself what you would like to dare a step for today.',
    },
    reflection: 'Where do I want to take my momentum today, and what might I be running from?',
    ritual: 'Walk or jog briskly for a few minutes until you feel your heartbeat, then stand completely still.',
  },
  queen: {
    themes: {
      love: 'Your warmth draws others in. Show yourself today as you are, with everything that makes you feel alive.',
      career: 'Your self-assurance has an effect. Take on a task today on purpose in which you can shine.',
      change: 'Trusting yourself makes change easier to walk through. Remind yourself of your strengths today.',
      balance: 'Shining all the time calls for some shade as well. Give yourself a moment alone today when nobody wants anything from you.',
      creativity: 'Your presence is a creative force. Make something today that shows your personality.',
      self: 'You may like yourself as you are. Look in the mirror today and tell yourself something appreciative.',
    },
    reflection: 'How would I like to show myself today if I stopped making myself smaller?',
    ritual: 'Sit in the sunshine or by a bright window for two minutes, and let the warmth fall on your face.',
  },
  king: {
    themes: {
      love: 'Leading in a relationship means making room for both. Bring an idea today that moves you forward together.',
      career: 'Your vision can carry others along. Share your plan with someone today and invite them to join in.',
      change: 'Change needs someone who holds the direction. Keep the big goal in view today.',
      balance: 'Big plans call for patience with others. Give someone more time today than you would really like to.',
      creativity: 'Think big today. Sketch a project that truly excites you, and write the first step beside it.',
      self: 'You can lead, yourself included. Make a decision today that follows your wider view.',
    },
    reflection: 'Which vision would I like to bring a little closer today?',
    ritual: 'Write your big goal in one sentence, and below it the one step you are taking for it today.',
  },
});
