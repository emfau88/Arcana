/**
 * Module moon, English (0.9.0 Bulk 2): an adaptation of the German texts, not a word-for-word
 * translation. Every meaning names the tradition ("traditionally", "is seen as"), never an effect
 * of the moon. Rituals need only paper, pen, water, a window or the breath.
 */
import { moonTable } from './moon-keys.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = moonTable({
  phases: {
    new: {
      name: 'New Moon',
      keywords: 'Beginning · Stillness · Seed',
      meaning:
        'Traditionally, the new moon stands for the beginning of a cycle. The sky is dark, and nothing needs to be visible yet. Many traditions see this as a time to grow quiet and plant an intention, like a seed in dark soil. Whatever grows from it does not need a shape yet.',
      question: 'What would you like to let grow in this cycle?',
      impulse: 'A dark sky, a fresh beginning.',
    },
    'waxing-crescent': {
      name: 'Waxing Crescent',
      keywords: 'Courage · First steps · Hope',
      meaning:
        'The first thin crescent is traditionally seen as a sign of setting out. What began as an intention at the new moon takes on a first, still tender shape. Tradition sees this as a time for small, honest steps rather than big plans. A beginning that still feels unsure is a beginning all the same.',
      question: 'Which small step fits your intention?',
      impulse: 'Time for the first small step.',
    },
    'first-quarter': {
      name: 'First Quarter',
      keywords: 'Decision · Strength · Staying with it',
      meaning:
        'Half light, half dark: traditionally, the first quarter stands for the moment of decision. The first rush has passed, and it becomes clear what takes effort. In tradition, this is a time to take obstacles seriously and keep going anyway. One clear decision can carry more now than many new ideas.',
      question: 'Where do you need a clear decision right now?',
      impulse: 'Half in the light: time to decide.',
    },
    'waxing-gibbous': {
      name: 'Waxing Gibbous',
      keywords: 'Growth · Care · Patience',
      meaning:
        'The moon is nearly full, and traditionally this phase stands for care and patience. What you have started needs attention more than anything new. Many traditions see it as a time to fine-tune: a little more of this, a little less of that. Ripening cannot be rushed.',
      question: 'What still needs some care before it is ready?',
      impulse: 'Tending what is already growing.',
    },
    full: {
      name: 'Full Moon',
      keywords: 'Abundance · Clarity · Harvest',
      meaning:
        'The full moon is traditionally seen as the high point of the cycle. What has grown lies in plain light, the finished and the unfinished alike. In many traditions it is a night to pause, give thanks and look honestly. It also invites you to notice what has become too much.',
      question: 'What has come to light in this cycle?',
      impulse: 'Everything in the light: time to pause.',
    },
    'waning-gibbous': {
      name: 'Waning Gibbous',
      keywords: 'Gratitude · Sharing · Passing on',
      meaning:
        'After the high point, the light begins to wane. Traditionally, this phase stands for gratitude and for passing on what you have learned. Tradition sees it as a time for sorting: experiences find words, and abundance can be shared. Not everything has to be held on to in order to stay precious.',
      question: 'What have you learned that you would like to pass on?',
      impulse: 'Sort and share what you have learned.',
    },
    'last-quarter': {
      name: 'Last Quarter',
      keywords: 'Letting go · Clearing · Reviewing',
      meaning:
        'Half light, half dark again, this time on the wane. The last quarter is traditionally seen as a time to review the old and let it go. Habits, plans or things that no longer fit are free to leave. In tradition, this clearing makes room for the next beginning.',
      question: 'What are you ready to leave behind?',
      impulse: 'Checking what may stay.',
    },
    'waning-crescent': {
      name: 'Waning Crescent',
      keywords: 'Rest · Retreat · Preparation',
      meaning:
        'The last thin crescent traditionally stands for retreat and rest before the next beginning. The cycle is fading, and nothing new needs to be started. Many traditions see it as a time to do less and listen more. In this picture, rest is not standing still but getting ready.',
      question: 'Where would you like to give yourself some rest?',
      impulse: 'Rest before the next beginning.',
    },
  },
  about: {
    'about.astronomy':
      'Astronomy describes what happens in the sky: how much of the moon is lit and when the main phases occur. ARCANA calculates this on your device, without the internet.',
    'about.symbolic': 'The meaning tells what the moon phases stand for in old traditions. It is a picture to reflect on, not a prediction and not an effect of the moon.',
  },
  flows: {
    'flow.intention.1': 'Sit comfortably and breathe out slowly three times, longer than you breathe in. The new moon is a beginning, and a beginning needs nothing finished.',
    'flow.intention.2': 'Think about the next four weeks. What would you like to tend, begin or strengthen? Choose one thing, not three.',
    'flow.intention.3': 'Write your intention in one sentence. It can begin with “In this cycle, I am growing …” and be as small as feels honest.',
    'flow.intention.close': 'Your intention is now in your journal. At the full moon on {date}, you can look back at it.',
    'flow.reflection.1': 'Read your intention from the new moon in peace. There is nothing to judge, just notice how it feels to you today.',
    'flow.reflection.1.none': 'You did not set an intention for this cycle, and that is fine. You can simply look back at the last two weeks.',
    'flow.reflection.2': 'What has come to light since the new moon? Think of small things and big ones, of what went well and what is still unfinished.',
    'flow.reflection.3': 'Write down what you take with you from this cycle and what can go. One or two sentences are enough.',
    'flow.reflection.close': 'Your reflection is now in your journal. A new cycle begins with the next new moon, in its own time.',
  },
  rituals: {
    'still-water': {
      title: 'Still Water',
      body: 'Put a glass of water by the window and sit in front of it. Look into it for three breaths and think of something that may rest. Afterwards, drink the water slowly or pour it into a plant.',
      needs: 'a glass of water, a window',
    },
    'dark-window': {
      title: 'The Dark Window',
      body: 'In the evening, turn off the light and stand at the window. Let your gaze rest on the sky without looking for anything. Count ten calm breaths, then tell yourself quietly: that is enough for today.',
      needs: 'a window, your breath',
    },
    'evening-list': {
      title: 'Enough for Today',
      body: 'In the evening, write down three things that were enough today, even small ones. Read the list out loud once. Put the note away and take on nothing new for the rest of the evening.',
      needs: 'paper and pen',
    },
    'long-exhale': {
      title: 'The Long Breath',
      body: 'Place one hand on your breastbone. Breathe in for a count of four and out for six, for seven rounds. After each round, notice how your shoulders may drop a little.',
      needs: 'your breath',
    },
    'seed-sentence': {
      title: 'A Sentence to Grow',
      body: 'Write a single sentence that begins with “In this cycle, I am growing …”. Put the note where you see it every day. Read it once a day until the full moon without changing it.',
      needs: 'paper and pen',
    },
    'first-step': {
      title: 'The Smallest Step',
      body: 'Write down the smallest step that fits your intention, small enough to take in ten minutes. Take it today or tomorrow. Then tick it off on the note and keep it.',
      needs: 'paper and pen',
    },
    'morning-window': {
      title: 'The Morning Window',
      body: 'In the morning, open a window and take three breaths of fresh air. Think of what may grow in this cycle. Give yourself one sentence for the day before you close the window again.',
      needs: 'a window, your breath',
    },
    'letter-to-full': {
      title: 'A Letter to the Full Moon',
      body: 'Write yourself a short letter to read only at the full moon. Tell it what you wish for in this cycle and how you are right now. Fold it and write the date of the full moon on the outside.',
      needs: 'paper and pen',
    },
    'release-note': {
      title: 'The Letting-Go Note',
      body: 'Write down what you want to leave behind: a worry, a habit, an old plan. Fold the note twice and breathe out with each fold. Then tear it into small pieces and throw them away.',
      needs: 'paper and pen',
    },
    'thank-list': {
      title: 'Harvest of the Cycle',
      body: 'Write down three things that grew in this cycle, even small ones. Give thanks for each, quietly or out loud. Put the note with your intention from the new moon, if you set one.',
      needs: 'paper and pen',
    },
    'washing-hands': {
      title: 'Water over Your Hands',
      body: 'Hold your hands under cool running water for a while. Name in your mind what may go. Dry your hands slowly and breathe out deeply once.',
      needs: 'running water',
    },
    'crossed-line': {
      title: 'Crossing Out a Line',
      body: 'Take a list that goes with you: tasks, plans or resolutions. Read it calmly and cross out one line that no longer belongs to you. Next to it, write what this frees up.',
      needs: 'paper and pen',
    },
  },
});
