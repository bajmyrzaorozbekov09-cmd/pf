// Тексты страницы «Резюме». Основа — public/Resume_Orozbekov_Baimyrza.pdf
export const email = 'bajmyrzaorozbekov09@gmail.com'
export const pdf = '/Resume_Orozbekov_Baimyrza.pdf'

const core = ['HTML', 'CSS', 'JavaScript', 'React']
const web = 'HTML, CSS, JavaScript'

export const resume = {
  ru: {
    name: 'Орозбеков Баймырза Азатович',
    role: 'Frontend-разработчик',
    download: 'Скачать PDF',
    contact: 'Контакт',
    phone: 'Телефон',
    mail: 'Почта',
    cityLabel: 'Город',
    city: 'Кыргызстан, г. Бишкек',
    skillsTitle: 'Навыки',
    skills: [...core, 'GitHub', 'Git', 'Адаптивная вёрстка', 'Работа с API', 'Vercel'],
    profileTitle: 'Профиль',
    profile: 'Начинающий Frontend-разработчик. Изучаю HTML, CSS, JavaScript и React. Умею создавать современные и адаптивные веб-сайты, работать с интерфейсами и разрабатывать небольшие проекты. Постоянно развиваю свои навыки, изучаю новые технологии и стремлюсь стать профессиональным Frontend-разработчиком.',
    projectsTitle: 'Мои проекты',
    projects: [
      { title: 'Nexus Battle', text: 'Соревновательная фитнес-платформа. Мой главный проект.', points: ['Подсчёт упражнений через камеру', 'Дуэли, рейтинг и достижения', 'React, Firebase, MediaPipe'] },
      { title: 'To-Do List', text: 'Разработка приложения для управления задачами.', points: ['Добавление и удаление задач', 'Работа с интерфейсом', web] },
      { title: 'Calculator', text: 'Создание калькулятора.', points: ['Выполнение математических операций', 'Разработка интерактивного интерфейса', web] },
      { title: 'Ura Website', text: 'Создание и публикация веб-сайта.', points: ['Разработка дизайна', 'Работа с HTML, CSS и React'] },
    ],
    educationTitle: 'Образование',
    education: [
      { title: 'Изучение Frontend-разработки', text: 'Самостоятельное обучение', points: core },
      { title: 'Практическое обучение', text: 'Создание собственных веб-проектов', points: ['Работа с GitHub', 'Публикация сайтов на Vercel', 'Разработка адаптивных интерфейсов'] },
    ],
  },
  ky: {
    name: 'Орозбеков Баймырза Азатович',
    role: 'Frontend-иштеп чыгуучу',
    download: 'PDF жүктөп алуу',
    contact: 'Байланыш',
    phone: 'Телефон',
    mail: 'Почта',
    cityLabel: 'Шаар',
    city: 'Кыргызстан, Бишкек ш.',
    skillsTitle: 'Көндүмдөр',
    skills: [...core, 'GitHub', 'Git', 'Адаптивдүү верстка', 'API менен иштөө', 'Vercel'],
    profileTitle: 'Профиль',
    profile: 'Башталгыч Frontend-иштеп чыгуучумун. HTML, CSS, JavaScript жана React үйрөнүп жатам. Заманбап жана адаптивдүү веб-сайттарды түзүп, интерфейстер менен иштеп, чакан долбоорлорду жасай алам. Көндүмдөрүмдү дайыма өркүндөтүп, жаңы технологияларды үйрөнүп, кесипкөй Frontend-иштеп чыгуучу болууга умтулам.',
    projectsTitle: 'Менин долбоорлорум',
    projects: [
      { title: 'Nexus Battle', text: 'Мелдеш фитнес-платформасы. Менин негизги долбоорум.', points: ['Көнүгүүлөрдү камера аркылуу саноо', 'Дуэлдер, рейтинг жана жетишкендиктер', 'React, Firebase, MediaPipe'] },
      { title: 'To-Do List', text: 'Тапшырмаларды башкаруу үчүн тиркеме.', points: ['Тапшырмаларды кошуу жана өчүрүү', 'Интерфейс менен иштөө', web] },
      { title: 'Calculator', text: 'Калькулятор түзүү.', points: ['Математикалык амалдарды аткаруу', 'Интерактивдүү интерфейсти иштеп чыгуу', web] },
      { title: 'Ura Website', text: 'Веб-сайтты түзүү жана жарыялоо.', points: ['Дизайнды иштеп чыгуу', 'HTML, CSS жана React менен иштөө'] },
    ],
    educationTitle: 'Билим',
    education: [
      { title: 'Frontend-иштеп чыгууну үйрөнүү', text: 'Өз алдынча окуу', points: core },
      { title: 'Практикалык окуу', text: 'Өз веб-долбоорлорумду түзүү', points: ['GitHub менен иштөө', 'Сайттарды Vercel’де жарыялоо', 'Адаптивдүү интерфейстерди иштеп чыгуу'] },
    ],
  },
  en: {
    name: 'Baimyrza Orozbekov',
    role: 'Frontend Developer',
    download: 'Download PDF (in Russian)',
    contact: 'Contact',
    phone: 'Phone',
    mail: 'Email',
    cityLabel: 'City',
    city: 'Bishkek, Kyrgyzstan',
    skillsTitle: 'Skills',
    skills: [...core, 'GitHub', 'Git', 'Responsive design', 'Working with APIs', 'Vercel'],
    profileTitle: 'Profile',
    profile: 'Junior Frontend Developer. I am learning HTML, CSS, JavaScript and React. I can create modern, responsive websites, work with interfaces and develop small projects. I keep improving my skills, learning new technologies and working towards becoming a professional Frontend Developer.',
    projectsTitle: 'My projects',
    projects: [
      { title: 'Nexus Battle', text: 'A competitive fitness platform. My main project.', points: ['Counting exercises with the camera', 'Duels, leaderboard and achievements', 'React, Firebase, MediaPipe'] },
      { title: 'To-Do List', text: 'An app for managing tasks.', points: ['Adding and deleting tasks', 'Interface work', web] },
      { title: 'Calculator', text: 'A calculator app.', points: ['Mathematical operations', 'Interactive interface', web] },
      { title: 'Ura Website', text: 'A website, built and published.', points: ['Design', 'HTML, CSS and React'] },
    ],
    educationTitle: 'Education',
    education: [
      { title: 'Learning frontend development', text: 'Self-study', points: core },
      { title: 'Hands-on practice', text: 'Building my own web projects', points: ['Working with GitHub', 'Publishing websites on Vercel', 'Developing responsive interfaces'] },
    ],
  },
}
