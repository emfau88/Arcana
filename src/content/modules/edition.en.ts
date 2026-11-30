/**
 * Content module `edition`, English (V08.1). Profile depth per archetype and the 36 pairings.
 * Voice: "you", calm, symbolic, no diagnosis, no prediction. Pairings describe what two patterns
 * do with each other, never what the other person thinks or feels. British spelling, typographic
 * apostrophes (S-83). Keys: see edition-keys.ts.
 */
import { editionTable } from './edition-keys.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = editionTable(
  {
    seeker: {
      relation: [
        'In relationships you are often the one who asks rather than assumes. You want to know how the other person really is, and “I’m fine” rarely settles it for you.',
        'Closeness grows for you in conversation, in discovering things together, in thinking a step further. It gets hard when someone needs you to commit before you are ready. Then it helps to say clearly what is already certain, even while other things stay open. Whoever walks with you gets no finished plan, but real interest.',
      ],
      tensions: [
        'Between openness and commitment: you like to keep paths free, and you also long to truly belong somewhere. Both are real. This tension rarely dissolves, it wants to be held.',
        'Between seeking and finding: an answer you have found can feel like a loss, because the question was so alive. Ask yourself then whether you keep searching because something is missing, or because searching is familiar.',
      ],
      complementDeep:
        'With this second voice you carry a quiet restlessness that works in your favour. It speaks up when something has become too much a matter of course. You do not always have to follow it. Often it is enough to hear the question it asks.',
      rituals: [
        'Write down a question that has been with you for a while. Only the question, no answer.',
        'Carry this question with you for three days. Each evening, note one sentence about what you noticed.',
        'Read your three sentences in one go. Rephrase the question the way it sounds to you today.',
      ],
    },
    guardian: {
      relation: [
        'In relationships you are reliably there. You remember what matters to the other person and take care of it, often before anyone asks.',
        'Closeness shows for you in deeds: being there, looking after things, keeping your word. What comes hard is needing something yourself and saying so. Yet that is exactly what makes a relationship mutual. Those close to you may care for you too, if you let them.',
      ],
      tensions: [
        'Between giving and needing: you give easily and receive with difficulty. Over time this creates an imbalance nobody wanted. A wish spoken aloud is not a reproach.',
        'Between protecting and letting go: what you love, you want to keep safe. Sometimes what you love needs room to grow, and then your trust protects it better than your hand.',
      ],
      complementDeep:
        'This second voice asks in every situation what gives footing here. It makes you attentive to what wants tending: a place, a friendship, your own rhythm. Listen to it when everything moves too fast. It knows the worth of staying.',
      rituals: [
        'Walk through your room and choose a spot where you like to come to rest. Arrange it so that it invites you.',
        'On three days, sit in this spot for a few minutes. Do nothing for others, just sit and breathe.',
        'On the third day, write down one wish you have for yourself. Tell it to someone you trust, or say it out loud.',
      ],
    },
    visionary: {
      relation: [
        'In relationships you often sense the mood before a word has been spoken. Undertones rarely escape you.',
        'Closeness means for you being able to be quiet together and still feel connected. It gets delicate when you treat a hunch as fact and act on it without asking. Your intuition is a good start for a conversation, not a replacement for one. Ask about what you think you sense.',
      ],
      tensions: [
        'Between sensing and knowing: your intuition is fine, and it can be wrong. The art lies in trusting it and checking it all the same.',
        'Between openness and boundaries: you take in a great deal, including what does not belong to you. Withdrawing is therefore not escape for you, it is care.',
      ],
      complementDeep:
        'This second voice speaks in images, dreams and sudden ideas. It does not push itself forward and is easily drowned out by noise. Give it quiet minutes, and it shows you what lies beneath the surface. Take its hints as an invitation to look.',
      rituals: [
        'In the evening, put paper and a pen beside your bed. In the morning, write down one image or word that is still there.',
        'Repeat this on three mornings. Interpret nothing, only collect.',
        'Look at your three notes. Write one sentence about what connects them.',
      ],
    },
    alchemist: {
      relation: [
        'In relationships you can stay with difficult moments. Where others change the subject, you remain and ask what lies underneath.',
        'Closeness grows for you where people may ask something of each other. It becomes tiring when you see a task to be solved in every conflict. Some things do not want to be transformed, only endured or smiled at. Lightness is not avoidance.',
      ],
      tensions: [
        'Between depth and lightness: you look for what is essential and sometimes overlook what is simple. A carefree afternoon often changes more than a heavy conversation.',
        'Between changing and accepting: you know that almost anything can be transformed. That is exactly why leaving something as it is becomes a practice of its own.',
      ],
      complementDeep:
        'With this second voice you see raw material in difficulties. It does not ask why something happened, but what can become of it. That gives you strength in times of upheaval. Just make sure you allow yourself time to feel before you transform.',
      rituals: [
        'Write something heavy from recent times on a sheet of paper, in one sentence.',
        'Underneath, write what you learned from it or discovered in yourself. One sentence is enough.',
        'Fold the sheet and put it somewhere you rarely open. As you do, tell yourself that both may be true.',
      ],
    },
    wanderer: {
      relation: [
        'In relationships you bring movement. You suggest doing something, taking a different route, trying something for the first time.',
        'Closeness grows for you in shared experience, less in long talks. You need air, and that is not a sign of distance. It gets hard when your free space is mistaken for withdrawal. Say when you plan to return, and leaving becomes easier for everyone.',
      ],
      tensions: [
        'Between freedom and belonging: you want to be able to leave and still be expected back. That is not a contradiction, but it needs agreements.',
        'Between setting out and arriving: on the road you feel alive, and at the destination restlessness quickly stirs. Arriving can be practised, in small steps.',
      ],
      complementDeep:
        'This second voice grows loud when things get narrow. It advises a step outside, a different angle, fresh air. Often a short walk is enough for a thought to come loose. Movement is its way of thinking.',
      rituals: [
        'Walk a route you know, deliberately slowly. Notice three things you have not noticed before.',
        'The next day, take a different route to the same place.',
        'On the third day, stop at one point along the way for a few minutes. Afterwards, write down what showed itself when you did not walk on.',
      ],
    },
    creator: {
      relation: [
        'In relationships you want to make something together. A plan, a project, a beautifully laid table: you show affection by shaping things.',
        'Closeness means for you building something side by side. When a project grips you, though, you easily disappear into it. From the outside this can look like absence, even when you do not mean it that way. Invite people into your workshop instead of closing the door.',
      ],
      tensions: [
        'Between idea and completion: the beginning gives you wings, the finishing costs strength. Not every idea has to be carried through, but some deserve it.',
        'Between standards and joy: you see exactly how something could be, and you measure your work against it. Allow yourself things that are simply fun and need not become anything.',
      ],
      complementDeep:
        'With this second voice your fingers itch the moment you see a possibility. It does not only want to understand, it wants to make something. Give it small tasks when the big ones are missing. Even a rearranged shelf leaves it content.',
      rituals: [
        'Take a sheet of paper and draw or write for ten minutes, without a goal and without judging.',
        'The next day, carry on where you stopped. Change nothing, only add.',
        'On the third day, give the sheet a title. Show it to someone, or hang it up for a week.',
      ],
    },
    sage: {
      relation: [
        'In relationships you listen before you speak. You do not judge in haste, and that makes it easy to confide in you.',
        'Closeness grows for you through understanding. You want to know how a person thinks and what has shaped them. It gets hard when someone is not looking for advice, only for compassion. Then your presence is worth more than your insight.',
      ],
      tensions: [
        'Between understanding and feeling: you like to make sense of what happens, and sometimes that keeps it at arm’s length. A feeling does not have to be understood before it is allowed to be there.',
        'Between retreat and taking part: silence does you good, and too much of it makes you lonely. Your knowledge comes alive when you share it.',
      ],
      complementDeep:
        'This second voice asks you for a moment of distance before you act. It asks what is actually going on here and is not satisfied with the first explanation. That protects you from acting in haste. Trust it when everything looks urgent.',
      rituals: [
        'Choose a sentence that matters to you, from a book or from your life. Copy it out by hand.',
        'Read the sentence once each morning for three days. Let it work without explaining it.',
        'On the third evening, write underneath what the sentence says to you today.',
      ],
    },
    renewer: {
      relation: [
        'In relationships you can forgive and start afresh. Yesterday’s quarrel does not have to count for you today.',
        'Closeness means for you meeting each other anew, again and again. In doing so you sometimes move on faster than two people can. What is finished for you may still need a conversation. Stay with the old a moment longer before you turn the page.',
      ],
      tensions: [
        'Between letting go and staying with it: you sense early when something is over. Sometimes, though, it is only difficult and not over, and then patience is worth it.',
        'Between farewell and honouring: looking ahead comes easily to you. An ending that was never honoured, however, tends to return later.',
      ],
      complementDeep:
        'With this second voice you know that hardly anything is final. It shows you the door when you feel stuck and reminds you that you may begin again. Use it for small new beginnings in everyday life. Not every change has to be a clean break.',
      rituals: [
        'Write down three things that have come to an end recently, large or small.',
        'For each, write one sentence of thanks, even if the farewell was hard.',
        'Underneath, note one small beginning for this week. Start on it today.',
      ],
    },
  },
  {
    'seeker.seeker': {
      title: 'Two open questions',
      lead: 'Two people who ask rarely consider a conversation finished. Much may stay open between you, and that is often what feels like freedom.',
      gift: 'You can wonder together without anyone having to be right.',
      friction: 'When both want to move on, it easily stays unclear what is actually meant to hold.',
      question: 'Which question would you like to follow to its end together, for once?',
    },
    'seeker.guardian': {
      title: 'Question and footing',
      lead: 'Curiosity meets reliability here. One pattern opens doors, the other makes sure there is a home to come back to.',
      gift: 'This mixture gives courage with ground under it: new things can be dared because something solid remains.',
      friction: 'It gets hard when openness looks like restlessness and constancy like confinement.',
      question: 'Where does footing do you good right now, and where a new question?',
    },
    'seeker.visionary': {
      title: 'Seeking and sensing',
      lead: 'Questions and hunches complement each other like lamp and twilight. One side wants to name things, the other already senses a direction.',
      gift: 'Together you find words for things that would otherwise stay vague.',
      friction: 'Friction arises when too many questions talk a delicate feeling to pieces.',
      question: 'Which hunch deserves silence first and a question only afterwards?',
    },
    'seeker.alchemist': {
      title: 'Question and change',
      lead: 'Here curiosity meets the willingness to touch what is heavy. Questions gain depth, and change gains a direction.',
      gift: 'You can help each other look behind a difficulty instead of walking around it.',
      friction: 'It becomes tiring when everything must mean something and nothing may simply be light.',
      question: 'What could simply stay light between you today?',
    },
    'seeker.wanderer': {
      title: 'Two who set out',
      lead: 'Curiosity and movement spark each other. Hardly has a question been asked than a path lies ahead of you.',
      gift: 'With this connection the world grows larger, and hardly one day resembles another.',
      friction: 'What easily stays open is where you arrive and who looks after the staying.',
      question: 'Which place or habit could be your shared resting point?',
    },
    'seeker.creator': {
      title: 'Question and form',
      lead: 'One side asks, the other builds. So a loose idea turns into something you can touch.',
      gift: 'Ideas do not hang in the air between you, and works do not stay without meaning.',
      friction: 'It snags when the next question arrives before what was begun is finished.',
      question: 'Which idea deserves to be finished first?',
    },
    'seeker.sage': {
      title: 'Asking and understanding',
      lead: 'Curiosity finds a calm counterpart here. Questions are not fended off, they are weighed.',
      gift: 'Together, knowledge grows that stays alive because it keeps being questioned.',
      friction: 'It gets narrow when conversations happen only in the head and the heart waits outside.',
      question: 'What would you like not to understand, but simply to tell?',
    },
    'seeker.renewer': {
      title: 'Setting out, twice',
      lead: 'Whoever asks and whoever begins anew look in the same direction: forward. The old rarely holds you for long.',
      gift: 'This connection makes it easy to leave something behind and start fresh.',
      friction: 'What sometimes gets overlooked is what the past still had to say.',
      question: 'What from recent times would you like to take with you before you move on?',
    },
    'guardian.guardian': {
      title: 'Double footing',
      lead: 'Two who care well for others quickly build a safe nest. Reliability is not a question here, it is the keynote.',
      gift: 'Here one may let go and know that someone is there.',
      friction: 'What easily stays unspoken is who needs something right now, because both prefer to give.',
      question: 'What could you ask for today instead of giving it?',
    },
    'guardian.visionary': {
      title: 'Footing and hunch',
      lead: 'Fine intuition finds a sheltered space here. What is only sensed may simply be there for now, without being explained.',
      gift: 'One side offers safety, the other depth, and the two complement each other well.',
      friction: 'It becomes laborious when care wants to hold on to what is only just beginning to show.',
      question: 'Which feeling of yours needs room rather than protection?',
    },
    'guardian.alchemist': {
      title: 'Keeping and transforming',
      lead: 'One pattern holds, the other changes. Between these poles the question arises of what should stay and what may transform.',
      gift: 'Change happens gently here, and constancy stays flexible.',
      friction: 'It chafes when change looks like a threat or protection like standstill.',
      question: 'What should stay, precisely because other things are changing?',
    },
    'guardian.wanderer': {
      title: 'Home and horizon',
      lead: 'Staying and going meet here. It sounds like a contrast, and yet every journey needs a place to set out from.',
      gift: 'The open horizon gets a home, and the home gets fresh air.',
      friction: 'It gets hard when closeness is felt as a leash and freedom as a farewell.',
      question: 'How much horizon and how much home do you need this week?',
    },
    'guardian.creator': {
      title: 'Room for works',
      lead: 'Making things needs ground, and here it is. Care and creative power turn into something that lasts.',
      gift: 'In this connection ideas find time, calm and backing.',
      friction: 'It is easily overlooked that the caring side has ideas of its own.',
      question: 'Which project of your own are you putting aside right now?',
    },
    'guardian.sage': {
      title: 'Calm and counsel',
      lead: 'Two calm patterns come together. Reliability and understanding make a connection that needs little noise.',
      gift: 'Much becomes simpler in this connection because nobody has to prove anything.',
      friction: 'Movement is sometimes missing, since both patterns like to wait until someone else takes the first step.',
      question: 'Which small first step could you take yourself?',
    },
    'guardian.renewer': {
      title: 'Holding and letting go',
      lead: 'Keeping meets beginning anew. The tension between the two is not a fault, it is the theme of this connection.',
      gift: 'You can learn from each other when holding on carries and when letting go frees.',
      friction: 'It hurts when the new looks like a betrayal of the old.',
      question: 'What may go without anything important going missing?',
    },
    'visionary.visionary': {
      title: 'Two fine antennae',
      lead: 'Much is understood here without words. Moods travel back and forth between you, often faster than thoughts.',
      gift: 'Rarely does one feel so effortlessly seen as in this connection.',
      friction: 'Unchecked hunches can reinforce each other until nobody asks any more.',
      question: 'Which hunch could you say aloud today and have checked?',
    },
    'visionary.alchemist': {
      title: 'Sensing and transforming',
      lead: 'Depth meets depth. One side senses what wants to show itself, the other knows how to work with it.',
      gift: 'A vague feeling can turn into real change in this connection.',
      friction: 'Lightness sometimes falls short, because everything seems significant.',
      question: 'What would simply bring joy to you both?',
    },
    'visionary.wanderer': {
      title: 'Inner and outer paths',
      lead: 'One pattern travels inwards, the other outwards. Both return with images worth sharing.',
      gift: 'On the road more is noticed, and in the quiet more is lived.',
      friction: 'Pace is the hurdle: one rhythm needs pauses, the other distance.',
      question: 'Which pace suits you today?',
    },
    'visionary.creator': {
      title: 'Image and work',
      lead: 'Hunches become forms here. What one side sees inwardly, the other can make visible.',
      gift: 'This connection brings forth things that have meaning and beauty at once.',
      friction: 'It gets sensitive when an inner image is pressed into a fixed form too early.',
      question: 'Which idea still needs time before it takes shape?',
    },
    'visionary.sage': {
      title: 'Intuition and insight',
      lead: 'Hunch and understanding look at the same thing from two sides. Feeling gives the hint, thinking gives the order.',
      gift: 'Together a judgement emerges that is neither cold nor blurred.',
      friction: 'Quarrels arise when a feeling may only count once it has been justified.',
      question: 'Where do you trust your intuition more, and where your reasoning?',
    },
    'visionary.renewer': {
      title: 'Intuition and new beginning',
      lead: 'Whoever senses change early and whoever likes to begin anew recognise turning points quickly. Transitions are your shared terrain.',
      gift: 'You notice in good time when something is ending and find a good beginning after it.',
      friction: 'It becomes restless when every mood already counts as a sign for a fresh start.',
      question: 'What is only a mood right now, and what a real turning point?',
    },
    'alchemist.alchemist': {
      title: 'Double depth',
      lead: 'Two who do not shy away from what is heavy get to the essential quickly. Surface rarely lasts long between you.',
      gift: 'Here everything may be put on the table, including what has no place elsewhere.',
      friction: 'It becomes exhausting when every meeting turns into work on oneself.',
      question: 'When did you last simply laugh with this person?',
    },
    'alchemist.wanderer': {
      title: 'Change on the road',
      lead: 'Change within and movement without belong together here. A change of place often sets going what was already waiting inside.',
      gift: 'What is stuck comes loose more easily in this connection, because something is always moving.',
      friction: 'It turns fleeting when moving on replaces working things through.',
      question: 'What would show itself if you stayed this time instead of moving on?',
    },
    'alchemist.creator': {
      title: 'Matter and shape',
      lead: 'One side transforms, the other shapes. Experience, even hard experience, turns into something that can be shown.',
      gift: 'Pain does not stay mute, it finds an expression.',
      friction: 'It gets delicate when a work is meant to be finished before the change is complete.',
      question: 'What in you is still becoming and needs no conclusion?',
    },
    'alchemist.sage': {
      title: 'Experience and insight',
      lead: 'Change provides the experience, understanding the words for it. So what has happened turns into something that can be passed on.',
      gift: 'In this connection crises gain a meaning in hindsight, without being glossed over.',
      friction: 'Distance arises when one side is still in the middle of the feeling and the other is already sorting it.',
      question: 'Do you need understanding right now, or an explanation?',
    },
    'alchemist.renewer': {
      title: 'Ending and beginning',
      lead: 'Transforming and beginning anew are two halves of the same movement. What one side concludes, the other opens.',
      gift: 'Hardly any connection comes through upheaval as well as this one.',
      friction: 'Rest is missing when every change is followed at once by the next beginning.',
      question: 'What would like to fade out first before something new begins?',
    },
    'wanderer.wanderer': {
      title: 'Two on the road',
      lead: 'Movement is your shared language. Plans may change, and a detour counts as a gain.',
      gift: 'With this connection freedom does not feel lonely.',
      friction: 'The open point is who holds the thread when both set off at the same time.',
      question: 'What connects you even when each goes their own way?',
    },
    'wanderer.creator': {
      title: 'Path and work',
      lead: 'Impressions from the road become material here. One side gathers, the other builds something from it.',
      gift: 'What was lived does not evaporate, it takes a form that stays.',
      friction: 'It can grate, because a work demands staying power and the road keeps calling.',
      question: 'What from your recent paths would you like to keep hold of?',
    },
    'wanderer.sage': {
      title: 'Experiencing and understanding',
      lead: 'One pattern learns by walking, the other by growing still. Both look for the same thing: grasping how things hang together.',
      gift: 'Experience gains depth, and knowledge gains contact with the ground.',
      friction: 'Impatience stirs when one side already wants to go and the other is still thinking.',
      question: 'What did you last understand only because you tried it out?',
    },
    'wanderer.renewer': {
      title: 'New, again and again',
      lead: 'Open horizons and new beginnings make this connection light and quick. Standstill is hardly to be feared here.',
      gift: 'New chapters begin in this connection without much hesitation.',
      friction: 'Depth needs time, and time is short when something new keeps beckoning.',
      question: 'What would grow if you stayed with it a while longer?',
    },
    'creator.creator': {
      title: 'Two workshops',
      lead: 'Two makers inspire each other. One idea quickly becomes three, and the table is never empty.',
      gift: 'Here it is understood why a project sometimes matters more than the evening off.',
      friction: 'Comparison creeps in easily when two works grow side by side.',
      question: 'What could be built together instead of side by side?',
    },
    'creator.sage': {
      title: 'Work and measure',
      lead: 'Creative power meets a calm, examining eye. Ideas are not slowed down here, they are clarified.',
      gift: 'What emerges is sound, because enthusiasm and reflection work together.',
      friction: 'It stings when feedback arrives before the idea has learned to walk.',
      question: 'Which idea needs encouragement right now, and which a clear look?',
    },
    'creator.renewer': {
      title: 'New things into the world',
      lead: 'Making and beginning anew are related. Both patterns love the moment when something is there for the first time.',
      gift: 'Beginnings succeed in this connection with momentum and confidence.',
      friction: 'The toil of the middle, when a project turns sluggish, suits neither of the two patterns much.',
      question: 'Which project you have begun deserves a second attempt?',
    },
    'sage.sage': {
      title: 'Two quiet lamps',
      lead: 'Conversations between you go deep quickly and take their time. Silence is no problem here, it is part of the conversation.',
      gift: 'Rarely do people think things through together so thoroughly and so calmly.',
      friction: 'Feelings easily end up at the edge when understanding matters more than showing.',
      question: 'What are you feeling right now, with no explanation at all?',
    },
    'sage.renewer': {
      title: 'Looking back, setting out',
      lead: 'Understanding likes to look back, new beginning looks ahead. Together that gives a whole view of time.',
      gift: 'New beginnings grow wiser, and insights do not stay without consequence.',
      friction: 'It stalls when one side is still evaluating and the other is already on the way.',
      question: 'Which insight is waiting to finally change something?',
    },
    'renewer.renewer': {
      title: 'Two new pages',
      lead: 'Two who like to begin afresh keep giving each other a new chance. Holding a grudge is hard here.',
      gift: 'Mistakes are allowed to be over, and confidence returns quickly.',
      friction: 'Repetitions go unnoticed when every stumble is followed at once by a restart.',
      question: 'Which pattern would you like to look at this time before you begin anew?',
    },
  },
  {
    challengeDeep: {
      1: 'The shadow side of the one is traditionally going it alone. Someone who knows their own way early dislikes waiting for others and easily takes help for a brake. Notice the moments when you decide faster than you listen. A beginning that others help to carry loses none of its strength.',
      2: 'The two is traditionally the number of sensitivity, and that is exactly where its task lies. Someone who reads moods so precisely easily sets their own aside, until it is hard to feel what they themselves would like. Practise saying a wish out loud before you know how it lands. Clarity does not break a connection, it gives it ground.',
      3: 'With the three, the challenge traditionally lies in abundance. Many things call at once, and lightness can become a cloak under which serious things disappear. Stay with one thing a step longer than is comfortable. What you finish shows more of you than ten good beginnings.',
      4: 'The four traditionally stands for order, and its task begins where order becomes narrow. Plans give support, but they can also keep something unexpected from finding room. Check now and then which rule still serves you and which is only habit. A foundation is there to be lived on.',
      5: 'The five is traditionally the number of freedom, and its task is staying. When things get difficult, the next departure is often closer than the conversation. In such moments, ask yourself what you are leaving and where you are heading. Freedom also shows in choosing something and staying with it.',
      6: 'With the six, the task traditionally lies in the measure of care. Someone who likes to be there for others easily takes on more than is good, and feels responsible for things that belong to others. Tell helping apart from taking over. Some support consists of trusting someone to manage.',
      7: 'The seven traditionally stands for depth, and its challenge is withdrawal. It is safe inside your own head, but an insight nobody hears remains half. Share a thought before it is finished. Trust grows when others are allowed to see your open questions too.',
      8: 'The eight is traditionally the number of effectiveness, and its task is measure. Achievement carries far, but it can become the only yardstick for your own worth. Notice how you speak to yourself when something does not work out. Strength also shows in letting something rest.',
      9: 'With the nine, the challenge traditionally lies in letting go. Someone who sees the bigger picture sometimes holds on to old stories longer than they carry, out of loyalty or compassion. Ask yourself what is really still yours. An ending undoes nothing, it makes room.',
      11: 'The eleven is traditionally the number of fine perception, and its task is grounding. Many impressions arrive at once, and inner images can feel stronger than what lies in front of you. Give an inspiration a small, tangible form, such as a sentence or a sketch. That turns restlessness into something you can work with.',
      22: 'The twenty-two traditionally stands for building on a large scale, and its challenge is the weight of ambition. When the undertaking is huge, every small step seems too small. Measure a day by the stone you set, not by the finished house. Great plans succeed in stages and with others.',
      33: 'With the thirty-three, the task traditionally lies in the limit of giving. Compassion has no natural end, and so the wellbeing of others easily becomes your own duty. Treat exhaustion as an honest signal. Someone who takes good care of themselves has something to give for longer.',
    },
    yearArc: {
      1: 'Traditionally, year one colours each of its months with the question of beginning. A month of order then shows which foundation the new thing needs, a month of stillness checks the direction. Read the months as stages of a departure that build on one another.',
      2: 'In year two, all months traditionally stand under the sign of patience and connection. Even an energetic month then asks about togetherness rather than going it alone. Read the months as a conversation in which you sometimes speak and sometimes listen.',
      3: 'Year three traditionally gives every month something playful. A month of order then helps to give an idea its form, a month of endings clears the stage for something new. Read the months as sketches, some of which may become pictures.',
      4: 'In year four, every month traditionally asks what holds. Even a lively month then checks whether the foundation can bear the change. Read the months like courses of a wall: each rests on the one before, and none has to be the house on its own.',
      5: 'Year five traditionally brings movement into every month. A quiet month is then a rest along the way, a month of care is a reminder of who walks with you. Read the months as legs of a journey whose destination becomes clear on the road.',
      6: 'In year six, every month traditionally stands in the light of care and responsibility. A month of beginnings then asks whom your new start is good for, a month of drive asks whom you stand up for. Read the months as the yearly round of a house in which you live too.',
      7: 'Year seven traditionally gives all months a thoughtful colour. Even a sociable month then leaves room for the question behind it. Read the months as chapters of a book that you read slowly, and in which the notes in the margin count.',
      8: 'In year eight, every month traditionally asks about effect and measure. A month of patience then shows where strength grows through waiting, a month of joy shows what the effort is worth. Read the months as stages of a piece of work to which the breaks belong as well.',
      9: 'Year nine traditionally lays over every month the question of what may be brought to a close. A month of beginnings then prepares rather than begins. Read the months as tidying up room by room, until there is space at the end for a new cycle.',
    },
  },
);
