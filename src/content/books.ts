/**
 * Bookshelf data: the single source of truth for /bookshelf.
 *
 * To add a book: append one object to `books` below (title, author,
 * category, takeaway). Order in the array is the order on the page.
 * To remove a book: delete its object. Nothing else needs changing.
 *
 * Covers are optional. If you have one, drop an optimized .webp (about
 * 300 to 360 px wide) in src/assets/books/, import it below and set `cover`.
 * Without a cover, the card renders a typographic fallback automatically.
 *
 * Visible copy style: no em dashes; use commas, colons or semicolons.
 */
import stalkingTheWildPendulum from '../assets/books/stalking-the-wild-pendulum.webp'
import myBigToe from '../assets/books/my-big-toe.webp'
import thePowerOfNow from '../assets/books/the-power-of-now.webp'
import thePowerOfYourSubconsciousMind from '../assets/books/the-power-of-your-subconscious-mind.webp'
import becomingSupernatural from '../assets/books/becoming-supernatural.webp'
import breakingTheHabitOfBeingYourself from '../assets/books/breaking-the-habit-of-being-yourself.webp'
import innerEngineering from '../assets/books/inner-engineering.webp'
import karma from '../assets/books/karma.webp'
import theAlchemist from '../assets/books/the-alchemist.webp'
import aBriefHistoryOfTime from '../assets/books/a-brief-history-of-time.webp'
import sapiens from '../assets/books/sapiens.webp'
import theAlmanackOfNavalRavikant from '../assets/books/the-almanack-of-naval-ravikant.webp'
import thinkAndGrowRich from '../assets/books/think-and-grow-rich.webp'
import atomicHabits from '../assets/books/atomic-habits.webp'

/** Display order of the filter pills (after "All"). */
export const categories = [
  'Consciousness & Mind',
  'Philosophy & Inner Life',
  'Science & History',
  'Wealth & Habits',
] as const

export type BookCategory = (typeof categories)[number]

export type Book = {
  title: string
  author: string
  category: BookCategory
  /** One or two calm lines on what stayed with me. */
  takeaway: string
  /** Imported image URL; omit to use the typographic fallback cover. */
  cover?: string
}

export const books: Book[] = [
  // Consciousness & Mind
  {
    title: 'Stalking the Wild Pendulum',
    author: 'Itzhak Bentov',
    category: 'Consciousness & Mind',
    takeaway:
      'An engineer’s model of consciousness as vibration and rhythm. It made meditation feel less like mysticism and more like tuning a system.',
    cover: stalkingTheWildPendulum,
  },
  {
    title: 'My Big TOE',
    author: 'Thomas Campbell',
    category: 'Consciousness & Mind',
    takeaway:
      'A physicist frames reality as information and consciousness as the computer running it. For a developer, the metaphor lands uncomfortably well.',
    cover: myBigToe,
  },
  {
    title: 'The Power of Now',
    author: 'Eckhart Tolle',
    category: 'Consciousness & Mind',
    takeaway:
      'You are not the voice in your head; you are the one who notices it. Simple to read, a lifetime to practice.',
    cover: thePowerOfNow,
  },
  {
    title: 'The Power of Your Subconscious Mind',
    author: 'Joseph Murphy',
    category: 'Consciousness & Mind',
    takeaway:
      'What we repeat to ourselves quietly becomes the ground we stand on. A reminder to choose the inner script with care.',
    cover: thePowerOfYourSubconsciousMind,
  },
  {
    title: 'Becoming Supernatural',
    author: 'Joe Dispenza',
    category: 'Consciousness & Mind',
    takeaway:
      'Meditation as deliberate practice: shift the body’s state first, and new thoughts and choices follow.',
    cover: becomingSupernatural,
  },
  {
    title: 'Breaking the Habit of Being Yourself',
    author: 'Joe Dispenza',
    category: 'Consciousness & Mind',
    takeaway:
      'Personality is largely a set of memorized emotions. Notice the loop, and you can stop rehearsing it.',
    cover: breakingTheHabitOfBeingYourself,
  },

  // Philosophy & Inner Life
  {
    title: 'Inner Engineering',
    author: 'Sadhguru',
    category: 'Philosophy & Inner Life',
    takeaway:
      'Wellbeing is an inside job, and the inside can be engineered. Body, mind and energy treated as systems you can learn to operate.',
    cover: innerEngineering,
  },
  {
    title: 'Karma',
    author: 'Sadhguru',
    category: 'Philosophy & Inner Life',
    takeaway:
      'Karma is not a cosmic ledger but the memory of past actions shaping present tendencies. Responsibility here means the ability to respond.',
    cover: karma,
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Philosophy & Inner Life',
    takeaway:
      'The treasure is usually close to where you started; the journey is what lets you see it.',
    cover: theAlchemist,
  },

  // Science & History
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Science & History',
    takeaway:
      'Black holes, time and the origin of the universe, explained with clarity and humility. It keeps my sense of scale honest.',
    cover: aBriefHistoryOfTime,
  },
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'Science & History',
    takeaway:
      'Money, nations and companies are shared stories we agree to believe. Seeing them as stories makes them easier to hold lightly.',
    cover: sapiens,
  },

  // Wealth & Habits
  {
    title: 'The Almanack of Naval Ravikant',
    author: 'Eric Jorgenson',
    category: 'Wealth & Habits',
    takeaway:
      'Wealth comes from leverage and specific knowledge; happiness is a skill you can train. Both reward long-term thinking.',
    cover: theAlmanackOfNavalRavikant,
  },
  {
    title: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    category: 'Wealth & Habits',
    takeaway:
      'A clear, definite aim held with persistence. Older language, but the point about focused intention still holds.',
    cover: thinkAndGrowRich,
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Wealth & Habits',
    takeaway:
      'Small, consistent changes compound. Build the system and the identity, and the goals tend to take care of themselves.',
    cover: atomicHabits,
  },
]
