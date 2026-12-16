// Все тексты сайта на трёх языках.
// Порядок проектов совпадает с projectLinks ниже.

export const languages = [
  { code: 'ru', label: 'RU' },
  { code: 'ky', label: 'KG' },
  { code: 'en', label: 'EN' },
]

export const projectLinks = [
  { num: '01', link: 'https://final-d5125.web.app', featured: true, tags: ['React', 'Firebase', 'Firestore', 'MediaPipe', 'React Router', 'PWA'] },
  { num: '02', link: '/projects/mafia/', tags: ['React', 'Supabase', 'Realtime', 'Auth'] },
  { num: '03', link: '/projects/news/', tags: ['React', 'i18n', 'CSS Grid'] },
  { num: '04', link: '/projects/nexa/', tags: ['React', 'CSS', '@responsive'] },
  { num: '05', link: '/projects/catalog/', tags: ['React', 'React Router', '@routes'] },
  { num: '06', link: '/projects/creative/', tags: ['React', 'Framer Motion', 'Lucide'] },
  { num: '07', link: '/projects/todo/', tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
  { num: '08', link: '/projects/calculator/', tags: ['React', 'JavaScript', 'CSS'] },
  { num: '09', link: 'https://ura-lyart.vercel.app', tags: ['React', 'CSS', 'Vercel'] },
]

export const skillKeys = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'React Router', 'Vite',
  'Firebase', 'Supabase', '@responsiveLayout', 'Git', 'GitHub', 'Vercel', '@api', 'Framer Motion', 'Figma',
]

export const t = {
  ru: {
    name: 'Баймырза',
    initial: 'Б',
    menu: 'Меню',
    home: 'Главная',
    resume: { title: 'Резюме', kicker: '/ резюме' },
    nav: ['Проекты', 'Навыки', 'Контакты'],
    themeToDark: 'Включить тёмную тему',
    themeToLight: 'Включить светлую тему',
    langLabel: 'Язык',
    hello: 'Привет, меня зовут',
    roles: ['Frontend-разработчик', 'React-разработчик', 'Делаю веб-приложения', 'Создаю браузерные игры'],
    lead: 'Делаю сайты и веб-приложения, которыми удобно пользоваться: от лендингов до платформ с авторизацией, базой данных и игрой в реальном времени.',
    seeProjects: 'Смотреть проекты',
    writeMe: 'Написать мне',
    photo: 'Фото',
    status: 'Открыт к работе',
    stats: ['готовых проектов', 'технологий', 'адаптивная вёрстка', 'на связи'],
    worksKicker: '/ работы',
    projectsTitle: 'Проекты',
    open: 'Открыть проект',
    stackKicker: '/ стек',
    skillsTitle: 'Навыки',
    contactKicker: '/ контакты',
    contactTitle: 'Есть идея для проекта?',
    contactText: 'Напишите — отвечу быстро и обсудим задачу.',
    footer: 'Сделано с React',
    words: {
      api: 'Работа с API',
      responsive: 'Адаптив',
      routes: 'Динамические маршруты',
      responsiveLayout: 'Адаптивная вёрстка',
    },
    projects: [
      {
        title: 'Nexus Battle',
        type: 'Фитнес-платформа · главный проект',
        text: 'Соревновательная платформа для тренировок: камера считает упражнения через MediaPipe, игроки бьются в дуэлях, растут в рейтинге и открывают достижения. Есть друзья, профили с фото, админ-панель с 2FA, тёмная и светлая темы, несколько языков и установка как приложение (PWA).',
      },
      {
        title: 'Мафия онлайн',
        type: 'Многопользовательская игра',
        text: 'Игра «Мафия» по сети: создаёшь комнату, делишься кодом с друзьями, роли раздаются случайно. Ночные действия, проверки шерифа и голосование днём синхронизируются между игроками в реальном времени.',
      },
      {
        title: 'Новостной портал',
        type: 'Медиа-сайт',
        text: 'Сайт новостей с переключением русского и английского языка, бегущей строкой срочных новостей, виджетами погоды, курсов валют и рынков.',
      },
      {
        title: 'Nexa — Creative Studio',
        type: 'Лендинг агентства',
        text: 'Сайт креативной студии с фильтром работ по категориям, адаптивным мобильным меню и яркими градиентными карточками.',
      },
      {
        title: 'Каталог товаров',
        type: 'Многостраничное приложение',
        text: 'Магазин с несколькими страницами, карточками товаров, отдельной страницей для каждого товара по ссылке и страницей 404.',
      },
      {
        title: 'Creative Portfolio',
        type: 'Концепт портфолио',
        text: 'Минималистичный сайт-визитка с плавными появлениями блоков при прокрутке, светящимся фоном и иконками.',
      },
      {
        title: 'To-Do List',
        type: 'Приложение для задач',
        text: 'Список дел: добавляешь задачу, отмечаешь важные красным и удаляешь выполненные.',
      },
      {
        title: 'Calculator',
        type: 'Мини-проект',
        text: 'Калькулятор с кнопками: сложение, вычитание, умножение и деление, сброс и сообщение об ошибке при неверном вводе.',
      },
      {
        title: 'Ura — крестики-нолики',
        type: 'Браузерная игра',
        text: 'Игра для двоих на одном экране: сайт показывает, чей сейчас ход, и позволяет начать заново. Опубликована на Vercel.',
      },
    ],
  },

  ky: {
    name: 'Баймырза',
    initial: 'Б',
    menu: 'Меню',
    home: 'Башкы бет',
    resume: { title: 'Резюме', kicker: '/ резюме' },
    nav: ['Долбоорлор', 'Көндүмдөр', 'Байланыш'],
    themeToDark: 'Караңгы теманы күйгүзүү',
    themeToLight: 'Жарык теманы күйгүзүү',
    langLabel: 'Тил',
    hello: 'Салам, менин атым',
    roles: ['Frontend-иштеп чыгуучу', 'React-иштеп чыгуучу', 'Веб-тиркемелерди жасайм', 'Браузер оюндарын түзөм'],
    lead: 'Колдонууга ыңгайлуу сайттарды жана веб-тиркемелерди жасайм: лендингдерден баштап авторизациясы, маалымат базасы жана реалдуу убакыттагы оюну бар платформаларга чейин.',
    seeProjects: 'Долбоорлорду көрүү',
    writeMe: 'Мага жазыңыз',
    photo: 'Сүрөт',
    status: 'Жумушка даярмын',
    stats: ['даяр долбоор', 'технология', 'адаптивдүү верстка', 'байланыштамын'],
    worksKicker: '/ иштер',
    projectsTitle: 'Долбоорлор',
    open: 'Долбоорду ачуу',
    stackKicker: '/ стек',
    skillsTitle: 'Көндүмдөр',
    contactKicker: '/ байланыш',
    contactTitle: 'Долбоорго идеяңыз барбы?',
    contactText: 'Жазыңыз — тез жооп берем жана тапшырманы талкуулайбыз.',
    footer: 'React менен жасалган',
    words: {
      api: 'API менен иштөө',
      responsive: 'Адаптив',
      routes: 'Динамикалык маршруттар',
      responsiveLayout: 'Адаптивдүү верстка',
    },
    projects: [
      {
        title: 'Nexus Battle',
        type: 'Фитнес-платформа · негизги долбоор',
        text: 'Машыгуулар үчүн мелдеш платформасы: камера MediaPipe аркылуу көнүгүүлөрдү санайт, оюнчулар дуэлде беттешип, рейтингде көтөрүлүп, жетишкендиктерди ачышат. Достор, сүрөтү бар профилдер, 2FA менен корголгон админ-панель, караңгы жана жарык темалар, бир нече тил жана тиркеме катары орнотуу (PWA) бар.',
      },
      {
        title: 'Мафия онлайн',
        type: 'Көп оюнчулуу оюн',
        text: 'Интернет аркылуу «Мафия» оюну: бөлмө түзүп, анын кодун досторуңа жөнөтөсүң, ролдор кокусунан бөлүнөт. Түнкү аракеттер, шерифтин текшерүүсү жана күндүзгү добуш берүү оюнчулардын ортосунда реалдуу убакытта шайкештелет.',
      },
      {
        title: 'Жаңылыктар порталы',
        type: 'Медиа-сайт',
        text: 'Орус жана англис тилдерине которулган, шашылыш жаңылыктардын жылма сабы, аба ырайы, валюта курстары жана рыноктордун виджеттери бар жаңылыктар сайты.',
      },
      {
        title: 'Nexa — Creative Studio',
        type: 'Агенттиктин лендинги',
        text: 'Иштерди категория боюнча чыпкалоосу, адаптивдүү мобилдик менюсу жана ачык градиенттүү карточкалары бар чыгармачыл студиянын сайты.',
      },
      {
        title: 'Товарлар каталогу',
        type: 'Көп барактуу тиркеме',
        text: 'Бир нече барагы, товар карточкалары, ар бир товар үчүн шилтеме боюнча өзүнчө барагы жана 404 барагы бар дүкөн.',
      },
      {
        title: 'Creative Portfolio',
        type: 'Портфолио концепциясы',
        text: 'Сыдырганда блоктору акырындап пайда болгон, жаркыраган фону жана иконкалары бар минималисттик сайт-визитка.',
      },
      {
        title: 'To-Do List',
        type: 'Тапшырмалар тиркемеси',
        text: 'Иштердин тизмеси: тапшырма кошосуң, маанилүүлөрүн кызыл менен белгилейсиң жана бүткөндөрүн өчүрөсүң.',
      },
      {
        title: 'Calculator',
        type: 'Чакан долбоор',
        text: 'Баскычтары бар калькулятор: кошуу, кемитүү, көбөйтүү жана бөлүү, тазалоо жана туура эмес киргизүүдө ката жөнүндө билдирүү.',
      },
      {
        title: 'Ura — крестики-нолики',
        type: 'Браузер оюну',
        text: 'Бир экранда эки кишилик оюн: сайт азыр кимдин кезеги экенин көрсөтөт жана кайра баштоого мүмкүндүк берет. Vercel’де жарыяланган.',
      },
    ],
  },

  en: {
    name: 'Baimyrza',
    initial: 'B',
    menu: 'Menu',
    home: 'Home',
    resume: { title: 'Resume', kicker: '/ resume' },
    nav: ['Projects', 'Skills', 'Contact'],
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    langLabel: 'Language',
    hello: 'Hi, my name is',
    roles: ['Frontend Developer', 'React Developer', 'I build web apps', 'I make browser games'],
    lead: 'I build websites and web apps that are easy to use: from landing pages to platforms with sign-in, a database and real-time games.',
    seeProjects: 'View projects',
    writeMe: 'Message me',
    photo: 'Photo',
    status: 'Open to work',
    stats: ['finished projects', 'technologies', 'responsive layout', 'available'],
    worksKicker: '/ work',
    projectsTitle: 'Projects',
    open: 'Open project',
    stackKicker: '/ stack',
    skillsTitle: 'Skills',
    contactKicker: '/ contact',
    contactTitle: 'Have a project idea?',
    contactText: "Message me — I'll reply quickly and we'll talk it through.",
    footer: 'Made with React',
    words: {
      api: 'Working with APIs',
      responsive: 'Responsive',
      routes: 'Dynamic routes',
      responsiveLayout: 'Responsive design',
    },
    projects: [
      {
        title: 'Nexus Battle',
        type: 'Fitness platform · main project',
        text: 'A competitive workout platform: the camera counts exercises with MediaPipe, players fight in duels, climb the leaderboard and unlock achievements. It has friends, profiles with photos, an admin panel with 2FA, dark and light themes, several languages and install-as-app support (PWA).',
      },
      {
        title: 'Mafia Online',
        type: 'Multiplayer game',
        text: 'The Mafia party game, played online: create a room, share the code with friends, and roles are dealt at random. Night actions, sheriff checks and daytime voting stay in sync between players in real time.',
      },
      {
        title: 'News Portal',
        type: 'Media website',
        text: 'A news site with Russian and English versions, a breaking-news ticker, and weather, currency and market widgets.',
      },
      {
        title: 'Nexa — Creative Studio',
        type: 'Agency landing page',
        text: 'A creative studio website with work filtered by category, a responsive mobile menu and bright gradient cards.',
      },
      {
        title: 'Product Catalog',
        type: 'Multi-page app',
        text: 'A shop with several pages, product cards, its own page for every product by link, and a 404 page.',
      },
      {
        title: 'Creative Portfolio',
        type: 'Portfolio concept',
        text: 'A minimalist personal site with smooth on-scroll reveals, a glowing background and icons.',
      },
      {
        title: 'To-Do List',
        type: 'Task app',
        text: 'A to-do list: add a task, mark important ones in red and delete the ones you have finished.',
      },
      {
        title: 'Calculator',
        type: 'Mini project',
        text: 'A button calculator: addition, subtraction, multiplication and division, a clear button and an error message for invalid input.',
      },
      {
        title: 'Ura — Tic-Tac-Toe',
        type: 'Browser game',
        text: 'A game for two on one screen: the site shows whose turn it is and lets you start over. Published on Vercel.',
      },
    ],
  },
}

// '@key' → перевод из words, остальное как есть
export const word = (dict, value) =>
  value.startsWith('@') ? dict.words[value.slice(1)] : value
