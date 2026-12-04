import type { Localized } from './copy'
import portrait from '../assets/photos/rashit-aruzhan.webp'
import theatrePhoto from '../assets/activities/theatre-volunteering.webp'
import concertPhoto from '../assets/activities/concert-volunteering.webp'

interface ImageAsset {
  src: string
  width: number
  height: number
  alt: Localized
}

interface TimelineEntry {
  title: Localized
  date: Localized
  description: Localized
}

export interface Subject {
  code: string
  semester: number
  name: Localized
  description: Localized
  instructor?: string
}

interface Project {
  id: string
  title: Localized
  category: Localized
  semester: 4 | 5
  description: Localized
  type?: Localized
  details: Localized[]
  technologies?: string[]
  gallery?: ImageAsset[]
  terminal?: boolean
  link?: { kind: 'github' | 'demo'; url: string; status?: 'maintenance' }
}

interface Portfolio {
  introduction: Localized
  biography: Localized[]
  portrait: ImageAsset
  timeline: TimelineEntry[]
  subjects: Subject[]
  projects: Project[]
  email: string
}

const l = (en: string, kk: string, ru: string): Localized => ({ en, kk, ru })
const quoted = (text: string): Localized => l(text, text, text)

export const semesters = [
  { term: l('Fall 2024', '2024 жылғы күз', 'Осень 2024'), status: 'completed' },
  { term: l('Spring 2025', '2025 жылғы көктем', 'Весна 2025'), status: 'completed' },
  { term: l('Fall 2025', '2025 жылғы күз', 'Осень 2025'), status: 'completed' },
  { term: l('Spring 2026', '2026 жылғы көктем', 'Весна 2026'), status: 'completed' },
  { term: l('Fall 2026', '2026 жылғы күз', 'Осень 2026'), status: 'current' },
  { term: l('Spring 2027', '2027 жылғы көктем', 'Весна 2027'), status: 'upcoming' },
] as const

export const upcomingCourses = [
  l('Ethical Digital Design', 'Этикалық цифрлық дизайн', 'Этичный цифровой дизайн'),
  l('Information Systems Target Projects', 'Ақпараттық жүйелердің мақсатты жобалары', 'Целевые проекты информационных систем'),
  l('Data Storage and Analysis', 'Деректерді сақтау және талдау', 'Хранение и анализ данных'),
  l('Philosophy', 'Философия', 'Философия'),
  l('Backend Application Development with FastAPI', 'FastAPI көмегімен серверлік қолданбалар әзірлеу', 'Разработка серверных приложений с FastAPI'),
  l('Introduction to Business Management', 'Бизнесті басқаруға кіріспе', 'Введение в управление бизнесом'),
].map(title => ({ title, credits: 5 }))

export const portfolio: Portfolio = {
  introduction: l(
    'I’m Rashit Aruzhan, a third-year Information Systems student at KBTU in Almaty.',
    'Мен Рашит Аружанмын. Алматыдағы KBTU-да «Ақпараттық жүйелер» мамандығы бойынша үшінші курста оқимын.',
    'Я Рашит Аружан, учусь на третьем курсе KBTU в Алматы по специальности «Информационные системы».',
  ),
  biography: [
    l(
      'I’m Rashit Aruzhan, a third-year Information Systems student at Kazakh-British Technical University. I’m interested in technology, programming, and exploring different areas of IT.',
      'Мен Рашит Аружанмын. Қазақстан-Британ техникалық университетінде «Ақпараттық жүйелер» мамандығы бойынша үшінші курста оқимын. Технологияға, бағдарламалауға және АТ-ның түрлі бағыттарын зерттеуге қызығамын.',
      'Я Рашит Аружан, студентка третьего курса по специальности «Информационные системы» в Казахстанско-Британском техническом университете. Мне интересны технологии, программирование и разные направления ИТ.',
    ),
    l(
      'Outside of university, I enjoy reading books, solving Sudoku puzzles, and learning new things independently.',
      'Университеттен тыс уақытта кітап оқығанды, судоку шешкенді және жаңа нәрселерді өз бетімше үйренгенді ұнатамын.',
      'Вне университета я люблю читать книги, решать судоку и самостоятельно узнавать новое.',
    ),
  ],
  portrait: {
    src: portrait, width: 1000, height: 1333,
    alt: l('Rashit Aruzhan wearing a white T-shirt', 'Ақ жейде киген Рашит Аружан', 'Рашит Аружан в белой футболке'),
  },
  timeline: [
    {
      title: l('Ybyrai Altynsarin Secondary School No. 27', 'Ыбырай Алтынсарин атындағы №27 орта мектеп', 'Средняя школа № 27 имени Ыбырая Алтынсарина'),
      date: quoted('2013–2024'),
      description: l('Secondary Education', 'Орта білім', 'Среднее образование'),
    },
    {
      title: l('Kazakh-British Technical University (KBTU)', 'Қазақстан-Британ техникалық университеті (KBTU)', 'Казахстанско-Британский технический университет (KBTU)'),
      date: l('2024–Present', '2024 жылдан бері', '2024 — настоящее время'),
      description: l('Bachelor’s Degree in Information Systems · Third year', 'Ақпараттық жүйелер бакалавриаты · Үшінші курс', 'Бакалавриат по информационным системам · Третий курс'),
    },
  ],
  subjects: [
    { semester: 1, code: 'LAN1195',
      name: l("English Language", "Ағылшын тілі", "Английский язык"),
      description: l("Developing English reading, writing, listening and speaking skills.", "Ағылшын тілінде оқу, жазу, тыңдау және сөйлеу дағдыларын дамыту.", "Развитие навыков чтения, письма, аудирования и устной речи на английском.") },
    { semester: 1, code: 'INFT1101',
      name: l("Information and Communication Technologies", "Ақпараттық-коммуникациялық технологиялар", "Информационно-коммуникационные технологии"),
      description: l("Fundamentals of digital tools and communication systems.", "Цифрлық құралдар мен байланыс жүйелерінің негіздері.", "Основы цифровых инструментов и систем связи.") },
    { semester: 1, code: 'HUM1101',
      name: l("History of Kazakhstan", "Қазақстан тарихы", "История Казахстана"),
      description: l("Major periods and events in Kazakhstan’s history.", "Қазақстан тарихының негізгі кезеңдері мен оқиғалары.", "Основные периоды и события истории Казахстана.") },
    { semester: 1, code: 'MAT1245',
      name: l("Calculus I", "Математикалық анализ I", "Математический анализ I"),
      description: l("Limits, derivatives and introductory integration.", "Шектер, туындылар және интегралдау негіздері.", "Пределы, производные и основы интегрирования.") },
    { semester: 1, code: 'MATH1203',
      name: l("Linear Algebra for Engineers", "Инженерлерге арналған сызықтық алгебра", "Линейная алгебра для инженеров"),
      description: l("Vectors, matrices and systems of linear equations.", "Векторлар, матрицалар және сызықтық теңдеулер жүйелері.", "Векторы, матрицы и системы линейных уравнений.") },
    { semester: 1, code: 'CSCI1103',
      name: l("Principles of Programming I", "Бағдарламалау негіздері I", "Основы программирования I"),
      description: l("Core programming concepts, including variables and control flow.", "Айнымалылар мен басқару құрылымдарын қамтитын бағдарламалау негіздері.", "Базовые понятия программирования, включая переменные и управляющие конструкции.") },
    { semester: 2, code: 'CSCI1102',
      name: l("Discrete Structures", "Дискретті құрылымдар", "Дискретные структуры"),
      description: l("Logic, sets and other discrete mathematical structures.", "Логика, жиындар және басқа дискретті математикалық құрылымдар.", "Логика, множества и другие дискретные математические структуры.") },
    { semester: 2, code: 'LAN1195',
      name: l("English Language", "Ағылшын тілі", "Английский язык"),
      description: l("Continued practice in written and spoken English.", "Ағылшын тілінде жазбаша және ауызша қарым-қатынасты дамыту.", "Дальнейшая практика письменного и устного английского.") },
    { semester: 2, code: 'MAT1246',
      name: l("Calculus II", "Математикалық анализ II", "Математический анализ II"),
      description: l("Further study of integration, sequences and series.", "Интегралдауды, тізбектер мен қатарларды тереңірек зерделеу.", "Дальнейшее изучение интегрирования, последовательностей и рядов.") },
    { semester: 2, code: 'HUM1141',
      name: l("Social and Political Studies", "Әлеуметтік және саяси зерттеулер", "Социальные и политические исследования"),
      description: l("Introduction to society, politics and their institutions.", "Қоғам, саясат және олардың институттарына кіріспе.", "Введение в изучение общества, политики и их институтов.") },
    { semester: 2, code: 'CSCI1204',
      name: l("Principles of Programming II", "Бағдарламалау негіздері II", "Основы программирования II"),
      description: l("Further practice in structuring programs and solving problems with code.", "Бағдарламаларды құрылымдау және код арқылы есеп шығару дағдыларын дамыту.", "Дальнейшая практика организации программ и решения задач с помощью кода.") },
    { semester: 3, code: 'CSCI2105',
      name: l("Algorithms and Data Structures", "Алгоритмдер мен деректер құрылымдары", "Алгоритмы и структуры данных"),
      description: l("Organizing data and evaluating algorithms for common problems.", "Деректерді ұйымдастыру және жиі кездесетін есептерге арналған алгоритмдерді бағалау.", "Организация данных и оценка алгоритмов решения типовых задач.") },
    { semester: 3, code: 'CSCI3115',
      name: l("Computer Systems Architecture", "Компьютерлік жүйелер архитектурасы", "Архитектура компьютерных систем"),
      description: l("How processors, memory and other computer components work together.", "Процессор, жад және басқа компьютер бөліктерінің бірлесіп жұмыс істеуі.", "Взаимодействие процессора, памяти и других компонентов компьютера.") },
    { semester: 3, code: 'CSCI2104',
      name: l("Databases", "Дерекқорлар", "Базы данных"),
      description: l("Relational data models, queries and database fundamentals.", "Реляциялық деректер модельдері, сұраулар және дерекқор негіздері.", "Реляционные модели данных, запросы и основы баз данных.") },
    { semester: 3, code: 'LAN1119',
      name: l("Russian Language", "Орыс тілі", "Русский язык"),
      description: l("Practice in reading, writing and communicating in Russian.", "Орыс тілінде оқу, жазу және қарым-қатынас жасау тәжірибесі.", "Практика чтения, письма и общения на русском языке.") },
    { semester: 3, code: 'STAT2201',
      name: l("Statistics", "Статистика", "Статистика"),
      description: l("Summarizing data and drawing conclusions from samples.", "Деректерді қорытындылау және іріктеме негізінде тұжырым жасау.", "Обобщение данных и выводы на основе выборок.") },
    { semester: 3, code: 'PHE108',
      name: l("Physical Education", "Дене шынықтыру", "Физическая культура"),
      description: l("Physical activity and the basics of fitness.", "Дене белсенділігі және дене дайындығының негіздері.", "Физическая активность и основы физической подготовки.") },
    { semester: 4, code: 'INFT2205',
      name: l("Web Development", "Веб-әзірлеу", "Веб-разработка"),
      description: l("Building and structuring web pages and applications.", "Веб-беттер мен қолданбаларды құру және құрылымдау.", "Создание и организация веб-страниц и приложений.") },
    { semester: 4, code: 'MAT1402',
      name: l("Database Analysis", "Дерекқорларды талдау", "Анализ баз данных"),
      description: l("Analyzing data relationships and database structures.", "Деректер байланыстары мен дерекқор құрылымдарын талдау.", "Анализ связей между данными и структур баз данных.") },
    { semester: 4, code: 'INFT2102',
      name: l("IT Infrastructure and Computer Networks", "АТ инфрақұрылымы және компьютерлік желілер", "ИТ-инфраструктура и компьютерные сети"),
      description: l("Fundamentals of network communication and IT infrastructure.", "Желілік байланыс пен АТ инфрақұрылымының негіздері.", "Основы сетевого взаимодействия и ИТ-инфраструктуры.") },
    { semester: 4, code: 'CSCI2106',
      name: l("Object-Oriented Programming and Design", "Объектіге бағытталған бағдарламалау және жобалау", "Объектно-ориентированное программирование и проектирование"),
      description: l("Designing software around classes, objects and their relationships.", "Кластар, объектілер және олардың байланыстары негізінде бағдарламалық жасақтаманы жобалау.", "Проектирование программ на основе классов, объектов и связей между ними.") },
    { semester: 4, code: 'LAN1176',
      name: l("Professional Kazakh Language", "Кәсіби қазақ тілі", "Профессиональный казахский язык"),
      description: l("Using Kazakh in professional contexts.", "Қазақ тілін кәсіби ортада қолдану.", "Использование казахского языка в профессиональной среде.") },
    { semester: 4, code: 'PHE108',
      name: l("Physical Education", "Дене шынықтыру", "Физическая культура"),
      description: l("Physical activity and the basics of fitness.", "Дене белсенділігі және дене дайындығының негіздері.", "Физическая активность и основы физической подготовки.") },
    { semester: 5, code: 'LAN1170',
      name: l("Volunteering", "Еріктілік", "Волонтёрство"),
      description: l("The role of volunteering and participation in community activities.", "Еріктіліктің рөлі және қоғамдық іс-шараларға қатысу.", "Роль волонтёрства и участие в общественных мероприятиях.") },
    { semester: 5, code: 'INFT1403',
      name: l("Innovation Ecosystem", "Инновациялық экожүйе", "Инновационная экосистема"),
      description: l("People, organizations and resources that support innovation.", "Инновацияны қолдайтын адамдар, ұйымдар және ресурстар.", "Люди, организации и ресурсы, которые поддерживают инновации.") },
    { semester: 5, code: 'CSCI2208',
      name: l("Software Engineering Tools", "Бағдарламалық инженерия құралдары", "Инструменты программной инженерии"),
      description: l("Tools for developing, collaborating on and testing software.", "Бағдарламаларды әзірлеу, бірлесіп жасау және тестілеу құралдары.", "Инструменты для разработки, совместной работы и тестирования программ.") },
    { semester: 5, code: 'INFT4111',
      name: l("Cybersecurity Essentials", "Киберқауіпсіздік негіздері", "Основы кибербезопасности"),
      description: l("Basic principles of protecting digital systems and information.", "Цифрлық жүйелер мен ақпаратты қорғаудың негізгі қағидалары.", "Основные принципы защиты цифровых систем и информации.") },
    { semester: 5, code: 'INFT3106',
      name: l("Fundamentals of Business Information Systems", "Бизнестің ақпараттық жүйелерінің негіздері", "Основы информационных систем бизнеса"),
      description: l("How information systems support business processes and decisions.", "Ақпараттық жүйелердің бизнес-процестер мен шешімдер қабылдауға көмегі.", "Как информационные системы поддерживают бизнес-процессы и принятие решений.") },
    { semester: 5, code: 'INFT3107',
      name: l("Basics of Information Systems", "Ақпараттық жүйелер негіздері", "Основы информационных систем"),
      description: l("Core components and purposes of information systems.", "Ақпараттық жүйелердің негізгі құрамдас бөліктері мен мақсаттары.", "Основные компоненты и назначение информационных систем.") },
  ],
  projects: [
    {
      id: 'expense-tracker',
      title: l('Personal Expense Tracker', 'Жеке шығындарды есептеу', 'Учёт личных расходов'),
      category: l('Web Development', 'Веб-әзірлеу', 'Веб-разработка'),
      semester: 4,
      description: l(
        'A web application designed to help users track personal expenses, organize spending by category, and visualize their financial activity through an interactive dashboard.',
        'Жеке шығындарды тіркеуге, оларды санаттар бойынша реттеуге және интерактивті панельде қаржылық белсенділікті көруге арналған веб-қолданба.',
        'Веб-приложение для учёта личных расходов, распределения трат по категориям и просмотра финансовой активности на интерактивной панели.',
      ),
      details: [
        l('Expense tracking', 'Шығындарды тіркеу', 'Учёт расходов'),
        l('Category-based spending analysis', 'Шығындарды санат бойынша талдау', 'Анализ расходов по категориям'),
        l('Dashboard and charts', 'Бақылау панелі мен диаграммалар', 'Панель и диаграммы'),
        l('Calendar interface', 'Күнтізбе интерфейсі', 'Интерфейс календаря'),
        l('User profile interface', 'Пайдаланушы профилінің интерфейсі', 'Интерфейс профиля пользователя'),
      ],
      gallery: [],
    },
    {
      id: 'oop-final',
      title: l('OOP Final Project', 'ОББ бойынша қорытынды жоба', 'Итоговый проект по ООП'),
      category: l('Object-Oriented Programming', 'Объектіге бағытталған бағдарламалау', 'Объектно-ориентированное программирование'),
      semester: 4,
      type: l('Team Project', 'Топтық жоба', 'Командный проект'),
      description: l(
        'A console-based team project developed as part of the Object-Oriented Programming course.',
        '«Объектіге бағытталған бағдарламалау» пәні аясында топпен әзірленген консольдік жоба.',
        'Командный консольный проект, выполненный в рамках курса объектно-ориентированного программирования.',
      ),
      details: [
        l('Object-Oriented Programming', 'Объектіге бағытталған бағдарламалау', 'Объектно-ориентированное программирование'),
        l('Console Application Development', 'Консольдік қолданба әзірлеу', 'Разработка консольных приложений'),
        l('Team Collaboration', 'Топпен жұмыс', 'Командная работа'),
      ],
      terminal: true,
      link: { kind: 'github', url: 'https://github.com/ngzaaruu/oop_final_project' },
    },
    {
      id: 'smart-campus',
      title: l('Smart Campus Room Availability', 'Кампустағы бос аудиториялар', 'Свободные аудитории кампуса'),
      category: l('Software Engineering', 'Бағдарламалық инженерия', 'Программная инженерия'),
      semester: 5,
      description: l(
        'An academic web prototype that checks classroom availability for selected time intervals using predefined booking rules. It runs on demonstration data and is unaffiliated with KBTU’s room booking services.',
        'Таңдалған уақыт аралығында аудиторияның бос екенін алдын ала белгіленген брондау ережелері бойынша тексеретін оқу веб-прототипі. Ол демонстрациялық деректермен жұмыс істейді және KBTU-дың аудитория брондау қызметтеріне қатысы жоқ.',
        'Учебный веб-прототип для проверки доступности аудиторий в выбранные интервалы по заданным правилам бронирования. Он работает на демонстрационных данных и не связан со службами бронирования KBTU.',
      ),
      details: [
        l('Room availability checking', 'Аудиторияның бос екенін тексеру', 'Проверка доступности аудиторий'),
        l('Time interval validation', 'Уақыт аралығын тексеру', 'Проверка интервалов времени'),
        l('Booking conflict detection', 'Қабаттасқан брондарды анықтау', 'Выявление пересечений бронирований'),
        l('Availability explanations', 'Қолжетімділік себептерін көрсету', 'Пояснения о доступности'),
        l('Software testing', 'Бағдарламаны тестілеу', 'Тестирование ПО'),
      ],
      technologies: ['React', 'TypeScript', 'Vite', 'Vitest'],
      gallery: [],
      link: { kind: 'demo', url: 'https://smart-campus-room-av-90qp.bolt.host', status: 'maintenance' },
    },
  ],
  email: 'ar_rashit@kbtu.kz',
}

interface SkillGroup {
  title: Localized
  items: { label: Localized; icon?: string }[]
}

const skill = (name: string, icon?: string) => ({ label: quoted(name), icon })

export const technicalSkills: SkillGroup[] = [
  {
    title: l('Programming Languages', 'Бағдарламалау тілдері', 'Языки программирования'),
    items: [skill('C++', 'cplusplus'), skill('Python', 'python'), skill('Java', 'java'), skill('JavaScript', 'javascript'), skill('TypeScript', 'typescript')],
  },
  {
    title: l('Frontend Development', 'Фронтенд әзірлеу', 'Фронтенд-разработка'),
    items: [skill('HTML', 'html5'), skill('CSS', 'css3'), skill('React', 'react')],
  },
  {
    title: l('Databases', 'Дерекқорлар', 'Базы данных'),
    items: [skill('SQL'), { label: l('Database Design', 'Дерекқорды жобалау', 'Проектирование баз данных') }],
  },
  {
    title: l('Computer Science', 'Информатика', 'Информатика'),
    items: [
      { label: l('Algorithms & Data Structures', 'Алгоритмдер мен деректер құрылымдары', 'Алгоритмы и структуры данных') },
      { label: l('Object-Oriented Programming', 'Объектіге бағытталған бағдарламалау', 'Объектно-ориентированное программирование') },
      { label: l('Problem Solving', 'Есептерді шешу', 'Решение задач') },
    ],
  },
  {
    title: l('Developer Tools', 'Әзірлеуші құралдары', 'Инструменты разработчика'),
    items: [skill('Git', 'git'), skill('GitHub', 'github'), skill('Visual Studio Code', 'vscode')],
  },
]

export const activities = [
  {
    icon: 'theatre',
    image: {
      src: theatrePhoto, width: 900, height: 1200,
      alt: l('A volunteer putting up ARTиШОК Theatre posters', 'ARTиШОК театрының афишаларын іліп жатқан ерікті', 'Волонтёр расклеивает афиши театра ARTиШОК'),
    },
    title: l('Theatre Volunteering', 'Театрдағы еріктілік', 'Волонтёрство в театре'),
    description: l(
      'As part of my Volunteering course at KBTU, I participated in volunteer activities at theatre events in Almaty.',
      'KBTU-дағы «Еріктілік» пәні аясында Алматыдағы театр іс-шараларына ерікті ретінде қатыстым.',
      'В рамках курса «Волонтёрство» в KBTU я участвовала в театральных мероприятиях Алматы в качестве волонтёра.',
    ),
  },
  {
    icon: 'music',
    image: {
      src: concertPhoto, width: 900, height: 1048,
      alt: l('Concert volunteers holding their badges together', 'Бейдждерін бірге ұстап тұрған концерт еріктілері', 'Волонтёры концерта держат свои бейджи'),
    },
    title: l('Concert Volunteering', 'Концерттердегі еріктілік', 'Волонтёрство на концертах'),
    description: l(
      'I also participated as a volunteer at concerts held in Almaty, gaining experience in working with people and participating in cultural events.',
      'Алматыдағы концерттерге де ерікті ретінде қатысып, адамдармен жұмыс істеу және мәдени іс-шараларға қатысу тәжірибесін жинадым.',
      'Я также была волонтёром на концертах в Алматы, где получила опыт работы с людьми и участия в культурных мероприятиях.',
    ),
  },
  {
    icon: 'education',
    title: l('Independent Learning', 'Өз бетімше оқу', 'Самостоятельное обучение'),
    description: l(
      'Outside of university, I take online courses and independently explore different areas of IT. I enjoy learning new technologies, improving my programming skills, and expanding my knowledge beyond the university curriculum.',
      'Университеттен тыс уақытта онлайн курстарға қатысып, АТ-ның әртүрлі бағыттарын өз бетімше зерттеймін. Жаңа технологияларды үйрену, бағдарламалау дағдыларымды жетілдіру және оқу бағдарламасынан тыс білімімді кеңейту маған ұнайды.',
      'Вне университета я прохожу онлайн-курсы и самостоятельно изучаю разные направления ИТ. Мне нравится осваивать новые технологии, улучшать навыки программирования и расширять знания за пределами университетской программы.',
    ),
  },
] as const

export const plans = {
  introduction: [
    l(
      'I plan to explore different areas of IT, with a particular interest in backend development. My goal is to develop essential technical skills, learn modern technologies, and gain practical experience through real-world projects.',
      'АТ-ның әртүрлі бағыттарын зерттеуді жоспарлап жүрмін. Әсіресе бэкенд әзірлеуге қызығамын. Мақсатым — негізгі техникалық дағдыларды дамыту, заманауи технологияларды үйрену және нақты жобалар арқылы тәжірибе жинау.',
      'Я планирую изучать разные направления ИТ и особенно интересуюсь бэкенд-разработкой. Моя цель — развивать основные технические навыки, изучать современные технологии и получать практический опыт в реальных проектах.',
    ),
    l(
      'I want to become a well-rounded IT professional who can build reliable, secure, and efficient software solutions while continuously learning and adapting to new technologies.',
      'Үнемі білім алып, жаңа технологияларға бейімделе отырып, сенімді, қауіпсіз және тиімді бағдарламалық шешімдер жасай алатын жан-жақты АТ маманы болғым келеді.',
      'Я хочу стать разносторонним ИТ-специалистом, который умеет создавать надёжные, безопасные и эффективные программные решения, продолжая учиться и осваивать новые технологии.',
    ),
  ],
  roadmap: [
    { title: l('Backend Development', 'Бэкенд әзірлеу', 'Бэкенд-разработка'), items: [
      l('Advanced Python', 'Python тілін тереңдетіп оқу', 'Продвинутый Python'),
      quoted('FastAPI & Django'), quoted('REST APIs'),
      l('Server-side Architecture', 'Сервер архитектурасы', 'Серверная архитектура'),
    ] },
    { title: l('Database Management', 'Дерекқорларды басқару', 'Управление базами данных'), items: [
      quoted('PostgreSQL'), l('Advanced SQL', 'SQL тілін тереңдетіп оқу', 'Продвинутый SQL'),
      l('Database Optimization', 'Дерекқорды оңтайландыру', 'Оптимизация баз данных'), quoted('Redis'),
    ] },
    { title: l('DevOps & Cloud', 'DevOps және бұлт', 'DevOps и облако'), items: [
      quoted('Docker'), quoted('Linux'), quoted('CI/CD'), l('Cloud Computing', 'Бұлттық есептеулер', 'Облачные вычисления'),
    ] },
    { title: l('Software Engineering', 'Бағдарламалық инженерия', 'Программная инженерия'), items: [
      l('Clean Code', 'Таза код', 'Чистый код'), l('Design Patterns', 'Жобалау үлгілері', 'Шаблоны проектирования'),
      l('System Design', 'Жүйелерді жобалау', 'Проектирование систем'),
      l('Automated Testing', 'Автоматтандырылған тестілеу', 'Автоматизированное тестирование'),
    ] },
    { title: l('Cybersecurity', 'Киберқауіпсіздік', 'Кибербезопасность'), items: [
      l('Secure Coding', 'Қауіпсіз код жазу', 'Безопасное программирование'),
      l('API Security', 'API қауіпсіздігі', 'Безопасность API'),
      l('Authentication', 'Аутентификация', 'Аутентификация'), l('Authorization', 'Авторизация', 'Авторизация'),
    ] },
    { title: l('Professional Skills', 'Кәсіби дағдылар', 'Профессиональные навыки'), items: [
      l('Problem Solving', 'Есептерді шешу', 'Решение задач'),
      l('Technical Communication', 'Техникалық коммуникация', 'Техническая коммуникация'),
      l('Team Collaboration', 'Топпен жұмыс', 'Командная работа'),
      l('AI-assisted Development', 'ЖИ көмегімен әзірлеу', 'Разработка с помощью ИИ'),
    ] },
  ],
}
