import BookSearch from './js/BookSearch'
import Flashcards from './js/Flashcards'
import FocusTimer from './js/FocusTimer'
import GymLog from './js/GymLog'
import JokeButton from './js/JokeButton'
import QuickNotes from './js/QuickNotes'
import TodoList from './js/TodoList'
import TypingTest from './js/TypingTest'
import UnitConverter from './js/UnitConverter'
import Weather from './js/Weather'

// en-CA writes dates like 2026-12-31, the same way a date input does.
const now = new Date()
const today = now.toLocaleDateString('en-CA')
const newYear = `${now.getFullYear() + 1}-01-01`

// Python projects have fields (the form). JavaScript projects have a Tool (a component).
export const projects = [
  {
    slug: 'password-maker',
    title: 'password maker',
    language: 'python',
    file: 'password_maker.py',
    short: 'makes a strong random password.',
    how: 'Python puts all letters and numbers in one string and picks from it again and again. It uses secrets and not random, because secrets is made for passwords. Nothing is saved.',
    next: 'Some letters look the same, like l and I. Add a choice to leave them out.',
    fields: [
      { name: 'length', label: 'length (8 to 64)', value: '16' },
      { name: 'symbols', label: 'use symbols', type: 'yes or no', value: 'yes' },
    ],
  },
  {
    slug: 'bill-splitter',
    title: 'bill splitter',
    language: 'python',
    file: 'bill_splitter.py',
    short: 'splits a restaurant bill between friends, with the tip.',
    how: 'The money is counted in cents, so nothing gets lost. divmod gives two answers: how much each person pays, and how many cents are left over. Those cents go to the first people.',
    next: 'Add a field for tax.',
    fields: [
      { name: 'bill', label: 'bill ($)', value: '86.40' },
      { name: 'tip', label: 'tip (%)', value: '18' },
      { name: 'people', label: 'people', value: '3' },
    ],
  },
  {
    slug: 'days-until',
    title: 'days until',
    language: 'python',
    file: 'days_until.py',
    short: 'counts the days between two dates.',
    how: 'Python can subtract one date from another. Then // gives the full weeks and % gives the days that are left.',
    next: 'Count only work days, without Saturday and Sunday.',
    fields: [
      { name: 'start', label: 'from', type: 'date', value: today },
      { name: 'end', label: 'to', type: 'date', value: newYear },
    ],
  },
  {
    slug: 'savings-planner',
    title: 'savings planner',
    language: 'python',
    file: 'savings_planner.py',
    short: 'tells you how many months you need to save for something.',
    how: 'It takes the money you still need and divides it by what you save each month. math.ceil rounds up, because half a month of saving still means waiting for the whole month.',
    next: 'Turn it around: ask for the number of months and tell how much to save.',
    fields: [
      { name: 'goal', label: 'goal ($)', value: '1200' },
      { name: 'saved', label: 'already saved ($)', value: '200' },
      { name: 'monthly', label: 'saving each month ($)', value: '75' },
    ],
  },
  {
    slug: 'text-stats',
    title: 'text stats',
    language: 'python',
    file: 'text_stats.py',
    short: 'counts words and finds the ones you use most.',
    how: 'split cuts the text into words and strip takes away dots and commas. Counter counts how many times each word is there.',
    next: 'Skip small words like the, a and is, so the top 3 is more interesting.',
    fields: [
      {
        name: 'text',
        label: 'text',
        type: 'long text',
        value: 'I like small projects. Small projects are easy to finish, and finished projects teach me more.',
      },
    ],
  },
  {
    slug: 'text-cleaner',
    title: 'text cleaner',
    language: 'python',
    file: 'text_cleaner.py',
    short: 'removes extra spaces, empty lines and repeated lines.',
    how: 'It goes through the text line by line. split and join leave only one space between words. A line that is already in the clean list can be skipped.',
    next: 'Add a choice to sort the lines from a to z.',
    fields: [
      {
        name: 'text',
        label: 'messy text',
        type: 'long text',
        value: 'anna@mail.com\n\n   bob@mail.com\nanna@mail.com\n\ntoo    many    spaces',
      },
      { name: 'remove_repeats', label: 'remove repeated lines', type: 'yes or no', value: 'yes' },
    ],
  },
  {
    slug: 'expense-totals',
    title: 'expense totals',
    language: 'python',
    file: 'expense_totals.py',
    short: 'shows where your money goes.',
    how: 'Every line has a name and a price. rsplit cuts the line at the last space, so names with two words also work. Counter adds the prices with the same name together.',
    next: 'Show how many percent of the total each name is.',
    fields: [
      {
        name: 'text',
        label: 'one per line: name and price',
        type: 'long text',
        value: 'coffee 4.50\nbus ticket 2.75\nlunch 12\ncoffee 3.75\nlunch 9.50',
      },
    ],
  },
  {
    slug: 'shopping-list',
    title: 'shopping list merge',
    language: 'python',
    file: 'shopping_list.py',
    short: 'puts two shopping lists together and adds up the same items.',
    how: 'If a line starts with a number, that is the amount. If not, the amount is 1. A dictionary remembers the amount for each item.',
    next: 'Make egg and eggs count as the same item.',
    fields: [
      {
        name: 'text',
        label: 'all items, one per line',
        type: 'long text',
        value: '2 eggs\nmilk\nbread\n4 eggs\n3 apples\nmilk',
      },
    ],
  },
  {
    slug: 'file-sorter',
    title: 'file sorter',
    language: 'python',
    file: 'file_sorter.py',
    short: 'tells you which folder each file belongs in. it only reads the names, it does not move files.',
    how: 'Path finds the ending of a file name, like .jpg. The program looks for that ending in a dictionary of folders. If it is not there, the file goes to Other.',
    next: 'Copy the file to your computer and make it really move files with shutil.move. Try it on a test folder first.',
    fields: [
      {
        name: 'text',
        label: 'file names, one per line',
        type: 'long text',
        value: 'holiday.jpg\nhomework.docx\nsong.mp3\nindex.html\ncat.png\nREADME',
      },
    ],
  },
  {
    slug: 'compare-texts',
    title: 'compare two texts',
    language: 'python',
    file: 'compare_texts.py',
    short: 'shows which lines changed. minus is old, plus is new.',
    how: 'Python has a tool for this called difflib. It says which lines are equal and which are not, and the program writes a minus or a plus in front of them.',
    next: 'Count the changes and write the number at the end.',
    fields: [
      { name: 'old', label: 'old text', type: 'long text', value: 'milk\neggs\nbread' },
      { name: 'new', label: 'new text', type: 'long text', value: 'milk\ncheese\nbread\napples' },
    ],
  },
  {
    slug: 'to-do-list',
    title: 'to-do list',
    language: 'javascript',
    file: 'TodoList.jsx',
    Tool: TodoList,
    short: 'write down what you have to do. it stays in your browser.',
    how: 'The tasks are a list of objects. To change the list, the code makes a new one with map or filter, and React draws it again.',
    next: 'Add a button that removes all finished tasks.',
  },
  {
    slug: 'unit-converter',
    title: 'unit converter',
    language: 'javascript',
    file: 'UnitConverter.jsx',
    Tool: UnitConverter,
    short: 'miles, pounds, inches and fahrenheit, and back.',
    how: 'Every conversion is an object with its own small function. When you choose one, the code takes it from the list and calls the function with your number.',
    next: 'Add liters and gallons. You only need two new lines.',
  },
  {
    slug: 'joke-button',
    title: 'joke button',
    language: 'javascript',
    file: 'JokeButton.jsx',
    Tool: JokeButton,
    short: 'press it when you need a bad joke.',
    how: 'fetch asks a free joke service for a joke. await waits for the answer. If something goes wrong, catch shows a message.',
    next: 'Let people choose the kind of joke. The service also has Misc and Christmas.',
  },
  {
    slug: 'quick-notes',
    title: 'quick notes',
    language: 'javascript',
    file: 'QuickNotes.jsx',
    Tool: QuickNotes,
    short: 'save small notes and find them later. they stay in your browser.',
    how: 'New notes go to the start of the list. The search uses filter and includes to show only the notes with your word in them.',
    next: 'Add a button to edit a note.',
  },
  {
    slug: 'focus-timer',
    title: 'focus timer',
    language: 'javascript',
    file: 'FocusTimer.jsx',
    Tool: FocusTimer,
    short: 'work for 25 minutes, rest for 5.',
    how: 'When you press start, the code remembers the time when it should end. setInterval checks the clock a few times every second and shows what is left.',
    next: 'Show the time in the title of the tab with document.title.',
  },
  {
    slug: 'flashcards',
    title: 'flashcards',
    language: 'javascript',
    file: 'Flashcards.jsx',
    Tool: Flashcards,
    short: 'learn words with your own cards.',
    how: 'The code remembers the number of the card you see and if it is flipped. The % sign makes it start again after the last card.',
    next: 'Show the cards in random order.',
  },
  {
    slug: 'gym-log',
    title: 'gym log',
    language: 'javascript',
    file: 'GymLog.jsx',
    Tool: GymLog,
    short: 'write down your sets and see your best weight. it stays in your browser.',
    how: 'Every set is saved in a list. A loop goes through all sets and keeps the heaviest weight for each exercise in a Map.',
    next: 'Show the total weight you lifted today.',
  },
  {
    slug: 'typing-test',
    title: 'typing test',
    language: 'javascript',
    file: 'TypingTest.jsx',
    Tool: TypingTest,
    short: 'how fast can you type one sentence?',
    how: 'The clock starts with your first letter. The code compares every letter with the sentence and marks the wrong ones. When both are the same, it counts your speed.',
    next: 'Save the best speed, so you can try to beat it.',
  },
  {
    slug: 'book-search',
    title: 'book search',
    language: 'javascript',
    file: 'BookSearch.jsx',
    Tool: BookSearch,
    short: 'find books by title or author.',
    how: 'The code sends your words to Open Library, a free library on the internet. It gets a list of books back and map turns every book into a line on the page.',
    next: 'Show the cover of each book. Open Library has pictures too.',
  },
  {
    slug: 'weather',
    title: 'weather',
    language: 'javascript',
    file: 'Weather.jsx',
    Tool: Weather,
    short: 'the weather in any city, right now.',
    how: 'It asks two questions, one after the other. First: where is this city? Then: what is the weather in that place?',
    next: 'Add a button to change between fahrenheit and celsius.',
  },
]
