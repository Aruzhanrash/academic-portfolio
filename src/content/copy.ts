export const languages = ['en', 'kk', 'ru'] as const
export type Language = typeof languages[number]
export type Localized = Record<Language, string>

const en = {
  title: 'Rashit Aruzhan | Academic Portfolio',
  meta: 'Rashit Aruzhan’s academic portfolio. Information Systems at Kazakh-British Technical University.',
  name: 'Rashit Aruzhan', edition: 'Academic portfolio', home: 'Home', about: 'About',
  contact: 'Contact', skip: 'Skip to content', language: 'Site language',
  heading: 'Information|Systems', student: 'Student', location: 'Almaty, Kazakhstan',
  university: 'Kazakh-British Technical University', year: 'Third year',
  explore: 'Explore the portfolio',
  aboutTitle: 'About Me', timeline: 'Academic Timeline', academicEdit: 'Academic Edit',
}

const kk: typeof en = {
  title: 'Рашит Аружан | Академиялық портфолио',
  meta: 'Рашит Аружанның академиялық портфолиосы. Қазақстан-Британ техникалық университетіндегі ақпараттық жүйелер мамандығы.',
  name: 'Рашит Аружан', edition: 'Академиялық портфолио', home: 'Басты бет', about: 'Мен туралы',
  contact: 'Байланыс', skip: 'Негізгі мазмұнға өту', language: 'Сайт тілі',
  heading: 'Ақпараттық|жүйелер', student: 'Студент', location: 'Алматы, Қазақстан',
  university: 'Қазақстан-Британ техникалық университеті', year: 'Үшінші курс',
  explore: 'Портфолионы қарау',
  aboutTitle: 'Мен туралы', timeline: 'Оқу жолым', academicEdit: 'Пәндер каталогы',
}

const ru: typeof en = {
  title: 'Рашит Аружан | Академическое портфолио',
  meta: 'Академическое портфолио Рашит Аружан. Информационные системы в Казахстанско-Британском техническом университете.',
  name: 'Рашит Аружан', edition: 'Академическое портфолио', home: 'Главная', about: 'Обо мне',
  contact: 'Контакты', skip: 'Перейти к содержанию', language: 'Язык сайта',
  heading: 'Информационные|системы', student: 'Студентка', location: 'Алматы, Казахстан',
  university: 'Казахстанско-Британский технический университет', year: 'Третий курс',
  explore: 'Смотреть портфолио',
  aboutTitle: 'Обо мне', timeline: 'Учебный путь', academicEdit: 'Каталог дисциплин',
}

const labels = {
  darkMode: ['Dark mode', 'Қараңғы режим', 'Тёмный режим'],
  navigation: ['Main navigation', 'Негізгі навигация', 'Основная навигация'],
  sections: ['Menu', 'Мәзір', 'Меню'],
  navAbout: ['About', 'Мен туралы', 'Обо мне'],
  navEducation: ['Education', 'Білім', 'Образование'],
  navSkills: ['Skills', 'Дағдылар', 'Навыки'],
  navProjects: ['Projects', 'Жобалар', 'Проекты'],
  navActivities: ['Activities', 'Іс-шаралар', 'Активности'],
  navPlans: ['Future Plans', 'Алдағы жоспарлар', 'Планы'],
  academicIntro: ['Browse the course catalogue by semester.', 'Пәндер каталогын семестр бойынша қараңыз.', 'Просмотрите каталог дисциплин по семестрам.'],
  semester: ['Semester', 'Семестр', 'Семестр'],
  instructor: ['Instructor', 'Оқытушы', 'Преподаватель'],
  noSubjects: ['No courses are listed for this semester.', 'Бұл семестрге пәндер енгізілмеген.', 'Для этого семестра пока нет дисциплин.'],
  technical: ['Technical Skills', 'Техникалық дағдылар', 'Технические навыки'],
  technicalIntro: ['Technologies and technical skills developed through my academic studies and projects.', 'Оқу мен жобалар барысында танысқан технологиялар және дамытқан техникалық дағдылар.', 'Технологии и технические навыки, которые я осваивала во время учёбы и работы над проектами.'],
  work: ['Selected Work', 'Таңдаулы жұмыстар', 'Избранные работы'],
  workIntro: ['Three academic projects from my Information Systems studies.', 'Ақпараттық жүйелер мамандығы бойынша үш оқу жобасы.', 'Три учебных проекта по информационным системам.'],
  project: ['Project', 'Жоба', 'Проект'],
  github: ['View on GitHub', 'GitHub-та қарау', 'Посмотреть на GitHub'],
  demo: ['View demo', 'Демонстрацияны ашу', 'Открыть демоверсию'],
  maintenance: [
    'The external demo is temporarily unavailable due to maintenance.',
    'Сыртқы демо нұсқа техникалық жұмыстарға байланысты уақытша қолжетімсіз.',
    'Внешняя демоверсия временно недоступна из-за технических работ.',
  ],
  gallery: ['Project screenshots', 'Жоба скриншоттары', 'Скриншоты проекта'],
  beyond: ['Beyond Academics', 'Оқудан тыс', 'Вне учёбы'],
  beyondIntro: ['Learning and growing beyond the classroom.', 'Сабақтан тыс білім алу және даму.', 'Учёба и развитие за пределами аудитории.'],
  plans: ['What’s Next?', 'Алда не бар?', 'Что дальше?'],
  roadmap: ['Future Learning Roadmap', 'Алдағы оқу жоспары', 'План дальнейшего обучения'],
  completed: ['Completed', 'Аяқталған', 'Завершён'],
  current: ['Current', 'Ағымдағы', 'Текущий'],
  upcoming: ['Upcoming', 'Алдағы', 'Предстоящий'],
  openScreenshot: ['Open full-size screenshot', 'Скриншотты толық өлшемде ашу', 'Открыть скриншот в полном размере'],
  total: ['Total', 'Барлығы', 'Итого'],
  contactTitle: ['Let’s Connect.', 'Хабарласайық.', 'Давайте общаться.'],
  contactIntro: ['Feel free to reach out to me via email.', 'Маған электрондық пошта арқылы хабарласа аласыз.', 'Вы можете написать мне по электронной почте.'],
  privacy: [
    'This website is a personal academic portfolio created for educational purposes. It contains selected information about my studies, interests, and projects. The website does not request personal information from visitors or use a contact form. Your language preference is saved locally in your browser. External websites linked from this portfolio follow their own privacy practices.',
    'Бұл сайт білім беру мақсатында жасалған жеке академиялық портфолио. Онда оқуым, қызығушылықтарым және жобаларым туралы таңдаулы мәліметтер берілген. Сайт келушілерден жеке ақпарат сұрамайды және байланыс формасын пайдаланбайды. Таңдаған тіліңіз браузеріңіздің жергілікті жадында сақталады. Осы портфолиода сілтеме берілген сыртқы сайттар өздерінің құпиялылық ережелерін қолданады.',
    'Этот сайт — личное академическое портфолио, созданное для образовательных целей. Здесь собрана информация о моей учёбе, интересах и проектах. Сайт не запрашивает личные данные посетителей и не использует форму обратной связи. Выбранный язык сохраняется в локальном хранилище вашего браузера. На внешних сайтах, ссылки на которые размещены в портфолио, действуют свои правила конфиденциальности.',
  ],
  top: ['Back to top', 'Жоғары оралу', 'Наверх'],
} as const

type Labels = { [Key in keyof typeof labels]: string }
export type Copy = typeof en & Labels

function withLabels(base: typeof en, index: 0 | 1 | 2): Copy {
  const localized = Object.fromEntries(Object.entries(labels).map(([key, value]) => [key, value[index]])) as Labels
  return { ...base, ...localized }
}

export const copy = { en: withLabels(en, 0), kk: withLabels(kk, 1), ru: withLabels(ru, 2) }
