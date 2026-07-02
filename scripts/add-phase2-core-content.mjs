import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const locales = { en: 'en', uk: 'ua', ru: 'ru' };

const copy = {
  // Shared ecosystem language and Home foundations.
  'content.the.future.operating.system.for.modern.fam.2d1b14dcb6': {
    en: 'A connected ecosystem for pregnancy, child development, maternal wellbeing, family life, trusted knowledge and professional support — with Leia as a calm guide through every stage.',
    uk: 'Об’єднана екосистема для вагітності, розвитку дитини, добробуту мами, сімейного життя, перевірених знань і професійної підтримки — з Leia як турботливою провідницею на кожному етапі.',
    ru: 'Единая экосистема для беременности, развития ребёнка, благополучия мамы, семейной жизни, проверенных знаний и профессиональной поддержки — с Leia как заботливым проводником на каждом этапе.',
  },
  'content.one.ecosystem.supporting.67582d7315': {
    en: 'One future ecosystem bringing together',
    uk: 'Майбутня екосистема, що об’єднує',
    ru: 'Будущая экосистема, объединяющая',
  },
  'content.mother.wellbeing.78a762d4d2': { en: 'maternal wellbeing', uk: 'добробут мами', ru: 'благополучие мамы' },
  'content.mom.wellbeing.8bd71dbded': { en: 'Maternal Wellbeing', uk: 'Добробут мами', ru: 'Благополучие мамы' },
  'content.mother.wellbeing.98cfb34744': { en: 'Maternal Wellbeing', uk: 'Добробут мами', ru: 'Благополучие мамы' },
  'content.baby.13c3d98d3a': { en: 'Baby', uk: 'Дитина', ru: 'Ребёнок' },
  'content.baby.development.6f96d15596': { en: 'Child Development', uk: 'Розвиток дитини', ru: 'Развитие ребёнка' },
  'content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a': {
    en: 'Blossom Baby is a future family ecosystem for pregnancy, early childhood and family wellbeing. It is designed to connect trusted knowledge, practical tracking, community support, partner services and Leia in one thoughtful experience.',
    uk: 'Blossom Baby — майбутня сімейна екосистема для вагітності, раннього дитинства та добробуту сім’ї. Вона покликана об’єднати перевірені знання, зручне спостереження, підтримку спільноти, партнерські сервіси та Leia в одному продуманому просторі.',
    ru: 'Blossom Baby — будущая семейная экосистема для беременности, раннего детства и благополучия семьи. Она призвана объединить проверенные знания, удобное наблюдение, поддержку сообщества, партнёрские сервисы и Leia в одном продуманном пространстве.',
  },
  'content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a': {
    en: 'Leia is the AI guide at the heart of Blossom Baby. She is being designed to explain trusted information clearly, help families organize observations and notice patterns, and suggest when a question should be discussed with a qualified professional. Leia does not diagnose or prescribe treatment.',
    uk: 'Leia — AI-провідниця в серці Blossom Baby. Вона створюється, щоб зрозуміло пояснювати перевірену інформацію, допомагати сім’ям упорядковувати спостереження й помічати закономірності та підказувати, коли питання варто обговорити з кваліфікованим фахівцем. Leia не встановлює діагнозів і не призначає лікування.',
    ru: 'Leia — AI-проводник в центре Blossom Baby. Она создаётся, чтобы понятно объяснять проверенную информацию, помогать семьям систематизировать наблюдения и замечать закономерности, а также подсказывать, когда вопрос стоит обсудить с квалифицированным специалистом. Leia не ставит диагнозы и не назначает лечение.',
  },
  'content.absolutely.blossom.baby.is.gdpr.compliant..ca5319b9ba': {
    en: 'Privacy is a core product principle. Blossom Baby is being designed around consent, data minimization, clear controls and secure handling of family information. Formal compliance and security claims will be published only after the relevant reviews and certifications are complete.',
    uk: 'Конфіденційність є одним із головних принципів продукту. Blossom Baby проєктується навколо згоди, мінімізації даних, зрозумілих налаштувань і безпечної роботи із сімейною інформацією. Формальні заяви про відповідність і безпеку будуть опубліковані лише після необхідних перевірок і сертифікацій.',
    ru: 'Конфиденциальность — один из главных принципов продукта. Blossom Baby проектируется вокруг согласия, минимизации данных, понятных настроек и безопасной работы с семейной информацией. Формальные заявления о соответствии и безопасности будут опубликованы только после необходимых проверок и сертификаций.',
  },
  'content.we.re.currently.live.in.47.countries.acros.4e5d633747': {
    en: 'Blossom Baby is preparing for a multilingual launch. Join early access to receive updates about availability, supported regions and opportunities to help shape the ecosystem.',
    uk: 'Blossom Baby готується до багатомовного запуску. Приєднуйтеся до раннього доступу, щоб отримувати новини про доступність, підтримувані регіони та можливості долучитися до розвитку екосистеми.',
    ru: 'Blossom Baby готовится к многоязычному запуску. Присоединяйтесь к раннему доступу, чтобы получать новости о доступности, поддерживаемых регионах и возможностях участвовать в развитии экосистемы.',
  },
  'content.is.blossom.baby.s.medical.guidance.clinica.b2c1981a47': {
    en: 'Does Blossom Baby provide medical diagnosis or treatment?',
    uk: 'Чи надає Blossom Baby медичні діагнози або лікування?',
    ru: 'Предоставляет ли Blossom Baby медицинские диагнозы или лечение?',
  },
  'content.yes.every.health.recommendation.from.leia..3e7b71ae1f': {
    en: 'No. Blossom Baby and Leia provide educational information, observation tools and pathways to qualified care. They do not diagnose conditions, prescribe treatment or replace an examination by a licensed healthcare professional.',
    uk: 'Ні. Blossom Baby і Leia надають освітню інформацію, інструменти для спостереження та маршрути до кваліфікованої допомоги. Вони не встановлюють діагнозів, не призначають лікування й не замінюють огляд ліцензованого медичного фахівця.',
    ru: 'Нет. Blossom Baby и Leia предоставляют образовательную информацию, инструменты наблюдения и маршруты к квалифицированной помощи. Они не ставят диагнозы, не назначают лечение и не заменяют осмотр лицензированного медицинского специалиста.',
  },
  'content.what.stage.is.blossom.baby.at.30ce20fbdd': {
    en: 'What stage is Blossom Baby at today?', uk: 'На якому етапі зараз Blossom Baby?', ru: 'На каком этапе сейчас Blossom Baby?'
  },
  'content.we.re.a.post.revenue.product.launched.star.b505005912': {
    en: 'Blossom Baby is in the foundation and early-access stage. The team is building the product, multilingual content system, partner network and operating model while gathering feedback from families and qualified organizations.',
    uk: 'Blossom Baby перебуває на етапі створення фундаменту та раннього доступу. Команда розробляє продукт, багатомовну контентну систему, партнерську мережу й операційну модель, збираючи зворотний зв’язок від сімей і кваліфікованих організацій.',
    ru: 'Blossom Baby находится на этапе формирования фундамента и раннего доступа. Команда создаёт продукт, многоязычную контентную систему, партнёрскую сеть и операционную модель, собирая обратную связь от семей и квалифицированных организаций.',
  },
  'content.monitor.milestones.growth.charts.and.healt.29ae5bd6fe': {
    en: 'Keep milestones, growth notes and family observations organized over time, with gentle prompts to discuss concerning changes with a qualified professional.',
    uk: 'Зберігайте етапи розвитку, нотатки про зростання та сімейні спостереження впорядкованими, отримуючи делікатні підказки обговорити тривожні зміни з кваліфікованим фахівцем.',
    ru: 'Храните этапы развития, заметки о росте и семейные наблюдения в порядке, получая деликатные подсказки обсудить тревожные изменения с квалифицированным специалистом.',
  },
  'content.every.recommendation.is.backed.by.peer.rev.6239f5c311': {
    en: 'Educational guidance is intended to reference reputable open sources, international standards and reviewed regional recommendations, with clear source attribution and professional boundaries.',
    uk: 'Освітні матеріали мають спиратися на надійні відкриті джерела, міжнародні стандарти та перевірені регіональні рекомендації — із чітким зазначенням джерел і професійних меж.',
    ru: 'Образовательные материалы должны опираться на надёжные открытые источники, международные стандарты и проверенные региональные рекомендации — с ясным указанием источников и профессиональных границ.',
  },

  // Healthcare page.
  'content.a.dedicated.architecture.for.clinics.provi.362e6aa604': {
    en: 'A trusted space connecting families with reviewed health information, practical observation tools and qualified healthcare partners.',
    uk: 'Надійний простір, що поєднує сім’ї з перевіреною медичною інформацією, практичними інструментами спостереження та кваліфікованими healthcare-партнерами.',
    ru: 'Надёжное пространство, соединяющее семьи с проверенной медицинской информацией, практическими инструментами наблюдения и квалифицированными healthcare-партнёрами.',
  },
  'content.a.clear.path.for.families.and.care.teams.t.ceba90db9f': {
    en: 'Families receive clearer information and routes to professional care; participating organizations gain a thoughtful way to support people before and between appointments.',
    uk: 'Сім’ї отримують зрозумілішу інформацію та маршрути до професійної допомоги, а партнерські організації — продуманий спосіб підтримувати людей до та між консультаціями.',
    ru: 'Семьи получают более понятную информацию и маршруты к профессиональной помощи, а партнёрские организации — продуманный способ поддерживать людей до и между консультациями.',
  },
  'content.verified.providers.2b541c0e23': { en: 'Trusted Provider Information', uk: 'Надійна інформація про фахівців', ru: 'Надёжная информация о специалистах' },
  'content.a.structured.foundation.for.trusted.provid.e0a8e0659a': {
    en: 'Clear profiles, areas of practice and participation standards help families make informed choices without replacing medical judgment.',
    uk: 'Зрозумілі профілі, напрями практики та стандарти участі допомагають сім’ям робити усвідомлений вибір, не підміняючи медичне рішення.',
    ru: 'Понятные профили, направления практики и стандарты участия помогают семьям делать осознанный выбор, не подменяя медицинское решение.',
  },
  'content.provider.journeys.designed.around.relevant.74c6b9aa02': {
    en: 'Information and partner pathways are organized around pregnancy, child development, maternal wellbeing and the family’s current needs.',
    uk: 'Інформація та партнерські маршрути організовані навколо вагітності, розвитку дитини, добробуту мами й актуальних потреб сім’ї.',
    ru: 'Информация и партнёрские маршруты организованы вокруг беременности, развития ребёнка, благополучия мамы и актуальных потребностей семьи.',
  },
  'content.scalable.participation.paths.for.independe.d7c70fcbed': {
    en: 'Participation paths are designed for independent specialists, clinics, development centers and multidisciplinary support teams.',
    uk: 'Формати участі створюються для незалежних фахівців, клінік, центрів розвитку та мультидисциплінарних команд підтримки.',
    ru: 'Форматы участия создаются для независимых специалистов, клиник, центров развития и мультидисциплинарных команд поддержки.',
  },
  'content.architecture.for.clinics.hospitals.materni.e9e8c24306': {
    en: 'A future partner network for clinics, maternity centers, pediatric practices, development centers, mental-health support and family services.',
    uk: 'Майбутня партнерська мережа для клінік, пологових центрів, педіатричних практик, центрів розвитку, психологічної підтримки та сімейних сервісів.',
    ru: 'Будущая партнёрская сеть для клиник, родильных центров, педиатрических практик, центров развития, психологической поддержки и семейных сервисов.',
  },
  'content.structured.categories.for.ob.gyn.pediatric.10722fda32': {
    en: 'Relevant categories may include obstetrics, pediatrics, maternal mental health, nutrition, physiotherapy and early development.',
    uk: 'Відповідні категорії можуть охоплювати акушерство, педіатрію, ментальне здоров’я мами, харчування, фізіотерапію та ранній розвиток.',
    ru: 'Соответствующие категории могут включать акушерство, педиатрию, ментальное здоровье мамы, питание, физиотерапию и раннее развитие.',
  },
  'content.a.scalable.program.area.for.credentialing..0115b64c2c': {
    en: 'The partner program is being prepared for transparent review, onboarding, service information, family-safe communication and ongoing support.',
    uk: 'Партнерська програма готується до прозорої перевірки, онбордингу, опису послуг, безпечної комунікації із сім’ями та постійної підтримки.',
    ru: 'Партнёрская программа готовится к прозрачной проверке, онбордингу, описанию услуг, безопасной коммуникации с семьями и постоянной поддержке.',
  },
  'content.connect.with.the.blossom.baby.team.about.c.16b776f5c6': {
    en: 'Tell us about your organization, expertise and the families you support. We will share the current partnership pathway and next steps.',
    uk: 'Розкажіть про вашу організацію, експертизу та сім’ї, яким ви допомагаєте. Ми поділимося актуальним форматом партнерства й наступними кроками.',
    ru: 'Расскажите о вашей организации, экспертизе и семьях, которым вы помогаете. Мы поделимся актуальным форматом партнёрства и следующими шагами.',
  },

  // Community page.
  'content.a.dedicated.community.destination.for.fami.7e96057eaa': {
    en: 'A caring place for parent stories, honest questions, shared experience, practical support and future local family connections.',
    uk: 'Турботливий простір для батьківських історій, чесних запитань, спільного досвіду, практичної підтримки та майбутніх локальних знайомств сімей.',
    ru: 'Заботливое пространство для родительских историй, честных вопросов, общего опыта, практической поддержки и будущих локальных знакомств семей.',
  },
  'content.a.scalable.home.for.local.groups.stage.bas.4c62af5613': {
    en: 'Future community spaces will bring together families by life stage, interests and location — with thoughtful moderation and clear safety rules.',
    uk: 'Майбутні простори спільноти об’єднуватимуть сім’ї за життєвим етапом, інтересами та локацією — з уважною модерацією й чіткими правилами безпеки.',
    ru: 'Будущие пространства сообщества будут объединять семьи по жизненному этапу, интересам и локации — с внимательной модерацией и понятными правилами безопасности.',
  },
  'content.communities.organized.around.stage.locatio.cd8a9861d9': {
    en: 'Connect around pregnancy, newborn life, early development, family routines, local activities and shared interests.',
    uk: 'Спілкуйтеся навколо вагітності, життя з немовлям, раннього розвитку, сімейних звичок, локальних активностей і спільних інтересів.',
    ru: 'Общайтесь вокруг беременности, жизни с младенцем, раннего развития, семейных привычек, локальных активностей и общих интересов.',
  },
  'content.a.structured.space.for.questions.encourage.143448f788': {
    en: 'Ask questions, share what helped and receive encouragement from people who understand — without presenting personal experience as medical advice.',
    uk: 'Ставте запитання, діліться тим, що допомогло, й отримуйте підтримку від людей, які розуміють, — не видаючи особистий досвід за медичну пораду.',
    ru: 'Задавайте вопросы, делитесь тем, что помогло, и получайте поддержку от людей, которые понимают, — не выдавая личный опыт за медицинский совет.',
  },
  'content.a.future.ready.destination.for.moderated.e.6e4197a53c': {
    en: 'Reviewed expert conversations can add context to community questions while keeping professional guidance distinct from peer support.',
    uk: 'Перевірені розмови з експертами можуть додавати контекст до запитань спільноти, зберігаючи межу між професійною інформацією та підтримкою рівних.',
    ru: 'Проверенные беседы с экспертами могут добавлять контекст к вопросам сообщества, сохраняя границу между профессиональной информацией и поддержкой равных.',
  },
  'content.an.architecture.for.community.voices.famil.da2d8c7669': {
    en: 'Real family experiences, carefully moderated and shared with consent, can help others feel seen without exposing private information.',
    uk: 'Реальний сімейний досвід, уважно модерований і опублікований за згодою, може допомогти іншим відчути підтримку без розкриття приватної інформації.',
    ru: 'Реальный семейный опыт, внимательно модерируемый и опубликованный с согласия, может помочь другим почувствовать поддержку без раскрытия личной информации.',
  },
  'content.learn.from.trusted.experiences.and.moderat.a6e4789bc6': {
    en: 'Learn from thoughtfully moderated stories, practical ideas and clearly identified expert contributions.',
    uk: 'Навчайтеся на уважно модерованих історіях, практичних ідеях і чітко позначених матеріалах фахівців.',
    ru: 'Учитесь на внимательно модерируемых историях, практических идеях и ясно обозначенных материалах специалистов.',
  },
  'content.start.with.early.access.and.be.ready.when..7bcf12c5f1': {
    en: 'Join early access to follow community development and help shape safe, useful spaces for families.',
    uk: 'Приєднуйтеся до раннього доступу, стежте за розвитком спільноти й допомагайте створювати безпечні та корисні простори для сімей.',
    ru: 'Присоединяйтесь к раннему доступу, следите за развитием сообщества и помогайте создавать безопасные и полезные пространства для семей.',
  },

  // Knowledge page.
  'content.a.scalable.content.architecture.for.pregna.7517be826c': {
    en: 'A calm knowledge center for pregnancy, child development, maternal wellbeing and family life — built around transparent sources and clear professional boundaries.',
    uk: 'Спокійний центр знань про вагітність, розвиток дитини, добробут мами та сімейне життя — з прозорими джерелами й чіткими професійними межами.',
    ru: 'Спокойный центр знаний о беременности, развитии ребёнка, благополучии мамы и семейной жизни — с прозрачными источниками и ясными профессиональными границами.',
  },
  'content.future.ready.article.and.guide.categories..eb139d5f52': {
    en: 'Evidence-aware explanations for each stage of pregnancy, preparation for appointments, everyday wellbeing and informed questions for professionals.',
    uk: 'Зважені пояснення для кожного етапу вагітності, підготовки до консультацій, щоденного добробуту та усвідомлених запитань до фахівців.',
    ru: 'Взвешенные объяснения для каждого этапа беременности, подготовки к консультациям, повседневного благополучия и осознанных вопросов специалистам.',
  },
  'content.category.structure.for.trimester.wellbeing.13bd1afcf7': {
    en: 'Trimester changes, wellbeing, preparation, warning signs to discuss with a doctor and trusted support resources.',
    uk: 'Зміни за триместрами, добробут, підготовка, сигнали, які варто обговорити з лікарем, і надійні ресурси підтримки.',
    ru: 'Изменения по триместрам, благополучие, подготовка, сигналы, которые стоит обсудить с врачом, и надёжные ресурсы поддержки.',
  },
  'content.a.content.destination.for.development.feed.8455997bc8': {
    en: 'Clear information about development, feeding, sleep, everyday care and milestones — without turning general guidance into diagnosis.',
    uk: 'Зрозуміла інформація про розвиток, годування, сон, щоденний догляд та етапи зростання — без перетворення загальних рекомендацій на діагноз.',
    ru: 'Понятная информация о развитии, кормлении, сне, повседневном уходе и этапах роста — без превращения общих рекомендаций в диагноз.',
  },
  'content.category.structure.for.newborn.and.early.c.70b61e376b': {
    en: 'Knowledge for newborn care and early childhood, organized by age and linked to reputable sources.',
    uk: 'Знання про догляд за новонародженими й раннє дитинство, упорядковані за віком і пов’язані з надійними джерелами.',
    ru: 'Знания об уходе за новорождёнными и раннем детстве, организованные по возрасту и связанные с надёжными источниками.',
  },
  'content.a.content.destination.for.recovery.mental..e3deb4756e': {
    en: 'Supportive information about recovery, emotional wellbeing, nutrition, rest and asking for help after birth.',
    uk: 'Підтримувальна інформація про відновлення, емоційний добробут, харчування, відпочинок і звернення по допомогу після пологів.',
    ru: 'Поддерживающая информация о восстановлении, эмоциональном благополучии, питании, отдыхе и обращении за помощью после родов.',
  },
  'content.category.structure.for.evidence.based.mate.bdd49f31b1': {
    en: 'Maternal wellbeing information grounded in reputable recommendations and respectful of each person’s circumstances.',
    uk: 'Інформація про добробут мами, що спирається на надійні рекомендації та поважає обставини кожної людини.',
    ru: 'Информация о благополучии мамы, основанная на надёжных рекомендациях и учитывающая обстоятельства каждого человека.',
  },
  'content.a.content.destination.for.relationships.ro.4b1e4aa7ea': {
    en: 'Practical knowledge for relationships, shared routines, partners, caregivers and family life through change.',
    uk: 'Практичні знання про стосунки, спільні звички, партнерів, близьких і сімейне життя в періоди змін.',
    ru: 'Практические знания об отношениях, общих привычках, партнёрах, близких и семейной жизни в периоды перемен.',
  },
  'content.a.dedicated.architecture.for.leia.supporte.567c8e61ac': {
    en: 'Leia will help families navigate approved educational content, understand context and find the original source or appropriate professional pathway.',
    uk: 'Leia допомагатиме сім’ям орієнтуватися в затверджених освітніх матеріалах, розуміти контекст і знаходити першоджерело або відповідний професійний маршрут.',
    ru: 'Leia будет помогать семьям ориентироваться в утверждённых образовательных материалах, понимать контекст и находить первоисточник или подходящий профессиональный маршрут.',
  },
  'content.future.content.entries.organized.around.qu.140fb054c5': {
    en: 'Explanations organized around real family questions, with source links, review status and clear limits.',
    uk: 'Пояснення, організовані навколо реальних запитань сімей, із посиланнями на джерела, статусом перевірки та чіткими обмеженнями.',
    ru: 'Объяснения, организованные вокруг реальных вопросов семей, со ссылками на источники, статусом проверки и ясными ограничениями.',
  },
  'content.editorial.placement.for.selected.guides.ex.c0a7ddb888': {
    en: 'A curated space for useful guides, expert-reviewed explainers and family resources selected for clarity and relevance.',
    uk: 'Добірний простір для корисних гайдів, пояснень із експертною перевіркою та сімейних ресурсів, відібраних за ясністю й актуальністю.',
    ru: 'Отобранное пространство для полезных руководств, объяснений с экспертной проверкой и семейных ресурсов, выбранных за ясность и актуальность.',
  },
  'content.curated.foundational.resources.for.familie.cfd5a7688c': {
    en: 'Start with clear, practical resources for common questions across the family journey.',
    uk: 'Почніть із зрозумілих практичних матеріалів для поширених запитань на різних етапах сімейного шляху.',
    ru: 'Начните с понятных практических материалов для распространённых вопросов на разных этапах семейного пути.',
  },
  'content.future.content.reviewed.by.qualified.contr.09bb59c53a': {
    en: 'Specialist contributions will be clearly attributed, reviewed and separated from personal stories or sponsored content.',
    uk: 'Матеріали фахівців будуть чітко підписані, перевірені та відокремлені від особистих історій і спонсорського контенту.',
    ru: 'Материалы специалистов будут ясно подписаны, проверены и отделены от личных историй и спонсорского контента.',
  },

  // Advertisers page.
  'content.a.dedicated.architecture.for.brand.partner.708df551a5': {
    en: 'A family-safe partnership space for useful brand content, contextual campaigns, educational collaborations and future media opportunities.',
    uk: 'Безпечний для сімей партнерський простір для корисного бренд-контенту, контекстних кампаній, освітніх колаборацій і майбутніх медіаможливостей.',
    ru: 'Безопасное для семей партнёрское пространство для полезного бренд-контента, контекстных кампаний, образовательных коллабораций и будущих медиавозможностей.',
  },
  'content.structured.audience.pathways.across.pregna.6455268aad': {
    en: 'Connect with families through relevant contexts across pregnancy, early childhood, maternal wellbeing, healthcare and everyday family life.',
    uk: 'Взаємодійте із сім’ями у доречному контексті вагітності, раннього дитинства, добробуту мами, healthcare та повсякденного сімейного життя.',
    ru: 'Взаимодействуйте с семьями в уместном контексте беременности, раннего детства, благополучия мамы, healthcare и повседневной семейной жизни.',
  },
  'content.reach.families.through.relevant.life.stage.970a20e32b': {
    en: 'Place useful messages where they naturally support a family’s current stage, without exploiting sensitive health information.',
    uk: 'Розміщуйте корисні повідомлення там, де вони природно підтримують актуальний етап сім’ї, не використовуючи чутливу медичну інформацію.',
    ru: 'Размещайте полезные сообщения там, где они естественно поддерживают текущий этап семьи, не используя чувствительную медицинскую информацию.',
  },
  'content.brand.participation.designed.for.a.family..56555125b9': {
    en: 'Partnership standards are designed to protect trust, label commercial content clearly and prioritize genuine family value.',
    uk: 'Стандарти партнерства покликані захищати довіру, чітко позначати комерційний контент і ставити реальну користь для сімей на перше місце.',
    ru: 'Стандарты партнёрства призваны защищать доверие, ясно обозначать коммерческий контент и ставить реальную пользу для семей на первое место.',
  },
  'content.clear.campaign.content.and.strategic.partn.abc9fefde7': {
    en: 'Explore campaign concepts, educational collaborations, partner services and longer-term ecosystem programs.',
    uk: 'Розгляньте концепції кампаній, освітні колаборації, партнерські сервіси та довгострокові програми екосистеми.',
    ru: 'Рассмотрите концепции кампаний, образовательные коллаборации, партнёрские сервисы и долгосрочные программы экосистемы.',
  },
  'content.architecture.for.stage.relevant.campaign.p.ac0b0727ab': {
    en: 'Contextual placements designed around relevant family needs, transparent labeling and consent-aware data use.',
    uk: 'Контекстні розміщення, створені навколо актуальних потреб сім’ї, прозорого маркування та використання даних із урахуванням згоди.',
    ru: 'Контекстные размещения, созданные вокруг актуальных потребностей семьи, прозрачной маркировки и использования данных с учётом согласия.',
  },
  'content.structured.opportunities.for.useful.family.d7b127b453': {
    en: 'Create genuinely useful educational or practical content with clear editorial and commercial boundaries.',
    uk: 'Створюйте справді корисний освітній або практичний контент із чіткими редакційними та комерційними межами.',
    ru: 'Создавайте действительно полезный образовательный или практический контент с чёткими редакционными и коммерческими границами.',
  },
  'content.scalable.entry.points.for.larger.brand.col.927e03718c': {
    en: 'Develop strategic programs for clinics, education services, family products, nutrition, vitamins, development centers and trusted support providers.',
    uk: 'Розвивайте стратегічні програми для клінік, освітніх сервісів, сімейних товарів, харчування, вітамінів, центрів розвитку та надійних служб підтримки.',
    ru: 'Развивайте стратегические программы для клиник, образовательных сервисов, семейных товаров, питания, витаминов, центров развития и надёжных служб поддержки.',
  },
  'content.a.dedicated.area.for.verified.audience.eng.a9b90a44dd': {
    en: 'Campaign reporting will use verified data only after measurement systems are connected, consented and tested.',
    uk: 'Звітність кампаній використовуватиме лише перевірені дані після підключення, налаштування згоди та тестування систем вимірювання.',
    ru: 'Отчётность кампаний будет использовать только проверенные данные после подключения, настройки согласия и тестирования систем измерения.',
  },
  'content.future.connection.point.for.verified.reach.3c52638467': {
    en: 'Audience estimates and reach will be shared transparently when reliable production data is available.',
    uk: 'Оцінки аудиторії та охоплення публікуватимуться прозоро, коли з’являться надійні production-дані.',
    ru: 'Оценки аудитории и охвата будут публиковаться прозрачно, когда появятся надёжные production-данные.',
  },
  'content.future.connection.point.for.performance.da.9cd56c51e6': {
    en: 'Partners will receive clear performance reporting based on agreed objectives and privacy-safe measurement.',
    uk: 'Партнери отримуватимуть зрозумілу звітність за погодженими цілями та privacy-safe вимірюванням.',
    ru: 'Партнёры будут получать понятную отчётность по согласованным целям и privacy-safe измерениям.',
  },
  'content.use.the.advertising.contact.path.to.reques.367f69d348': {
    en: 'Tell us about your brand, audience and goals to request the current partnership overview and media materials.',
    uk: 'Розкажіть про ваш бренд, аудиторію та цілі, щоб отримати актуальний огляд партнерства й медіаматеріали.',
    ru: 'Расскажите о вашем бренде, аудитории и целях, чтобы получить актуальный обзор партнёрства и медиаматериалы.',
  },

  // Investors page.
  'content.a.dedicated.investor.architecture.for.visi.df5523b02c': {
    en: 'A clear view of the Blossom Baby vision: family infrastructure combining AI, trusted knowledge, healthcare pathways, community, media and responsible commercial partnerships.',
    uk: 'Чітке бачення Blossom Baby: сімейна інфраструктура, що поєднує AI, перевірені знання, healthcare-маршрути, спільноту, медіа та відповідальні комерційні партнерства.',
    ru: 'Ясное видение Blossom Baby: семейная инфраструктура, объединяющая AI, проверенные знания, healthcare-маршруты, сообщество, медиа и ответственные коммерческие партнёрства.',
  },
  'content.blossom.baby.s.investor.narrative.remains..ed2b586873': {
    en: 'Blossom Baby is being built as one connected ecosystem rather than a single-purpose app — serving families while creating responsible infrastructure for professionals and partners.',
    uk: 'Blossom Baby створюється як єдина взаємопов’язана екосистема, а не застосунок однієї функції — для сімей і відповідальної інфраструктури фахівців та партнерів.',
    ru: 'Blossom Baby создаётся как единая взаимосвязанная экосистема, а не приложение одной функции — для семей и ответственной инфраструктуры специалистов и партнёров.',
  },
  'content.one.scalable.architecture.supporting.the.c.c3312558ad': {
    en: 'One product foundation can support the journey from pregnancy through early childhood while connecting knowledge, tools, community and services.',
    uk: 'Єдиний продуктовий фундамент може підтримувати шлях від вагітності до раннього дитинства, поєднуючи знання, інструменти, спільноту та сервіси.',
    ru: 'Единый продуктовый фундамент может поддерживать путь от беременности до раннего детства, объединяя знания, инструменты, сообщество и сервисы.',
  },
  'content.a.foundation.designed.for.future.market.an.99b0cfea6e': {
    en: 'The localization, content and partner foundations are designed for responsible expansion across languages, regions and healthcare contexts.',
    uk: 'Фундаменти локалізації, контенту та партнерств створені для відповідального масштабування між мовами, регіонами й healthcare-контекстами.',
    ru: 'Фундаменты локализации, контента и партнёрств созданы для ответственного масштабирования между языками, регионами и healthcare-контекстами.',
  },
  'content.a.structured.destination.for.validated.mar.2a2e88ac8f': {
    en: 'Market materials will distinguish sourced category research, internal assumptions and verified operating data.',
    uk: 'Ринкові матеріали чітко розділятимуть дослідження категорій із джерелами, внутрішні припущення та перевірені операційні дані.',
    ru: 'Рыночные материалы будут чётко разделять исследования категорий с источниками, внутренние предположения и проверенные операционные данные.',
  },
  'content.market.context.for.digital.family.products.f9160fec0a': {
    en: 'A growing need for trusted digital tools that support families across connected life stages.',
    uk: 'Зростаюча потреба в надійних цифрових інструментах, що підтримують сім’ї на пов’язаних життєвих етапах.',
    ru: 'Растущая потребность в надёжных цифровых инструментах, поддерживающих семьи на связанных жизненных этапах.',
  },
  'content.market.context.for.connected.maternity.and.de580b101b': {
    en: 'An opportunity to improve how educational information, family observations and qualified care pathways connect.',
    uk: 'Можливість краще поєднати освітню інформацію, сімейні спостереження та маршрути до кваліфікованої допомоги.',
    ru: 'Возможность лучше соединить образовательную информацию, семейные наблюдения и маршруты к квалифицированной помощи.',
  },
  'content.market.context.for.trusted.brands.and.part.277ae7532e': {
    en: 'A large family economy where trust, relevance and responsible partnerships matter more than advertising volume.',
    uk: 'Велика сімейна економіка, де довіра, доречність і відповідальні партнерства важливіші за обсяг реклами.',
    ru: 'Большая семейная экономика, где доверие, уместность и ответственные партнёрства важнее объёма рекламы.',
  },
  'content.a.production.ready.location.for.verified.t.a3f565f790': {
    en: 'This area is reserved for verified product, retention, geographic and partnership metrics as the early-access program develops.',
    uk: 'Цей розділ призначений для перевірених продуктових, retention, географічних і партнерських показників у міру розвитку раннього доступу.',
    ru: 'Этот раздел предназначен для проверенных продуктовых, retention, географических и партнёрских показателей по мере развития раннего доступа.',
  },
  'content.future.connection.point.for.verified.produ.cfac9394bb': {
    en: 'Product progress will be reported with defined metrics and evidence rather than promotional estimates.',
    uk: 'Прогрес продукту повідомлятиметься за визначеними метриками й доказами, а не рекламними оцінками.',
    ru: 'Прогресс продукта будет сообщаться по определённым метрикам и доказательствам, а не рекламным оценкам.',
  },
  'content.future.connection.point.for.verified.ecosy.955ee30296': {
    en: 'Network growth will reflect active, reviewed relationships rather than unverified partner counts.',
    uk: 'Зростання мережі відображатиме активні перевірені відносини, а не непідтверджені числа партнерів.',
    ru: 'Рост сети будет отражать активные проверенные отношения, а не неподтверждённые числа партнёров.',
  },
  'content.qualified.investors.can.use.the.dedicated..607c95dcf8': {
    en: 'Investors can request the current project overview, discuss the operating thesis and arrange a focused conversation with the team.',
    uk: 'Інвестори можуть запросити актуальний огляд проєкту, обговорити операційну тезу та домовитися про предметну розмову з командою.',
    ru: 'Инвесторы могут запросить актуальный обзор проекта, обсудить операционную гипотезу и договориться о предметном разговоре с командой.',
  },

  // Contact page and forms.
  'content.dedicated.contact.paths.for.families.healt.763b5664ed': {
    en: 'One contact point for families, healthcare partners, advertisers, investors, press and general support.',
    uk: 'Єдина точка контакту для сімей, healthcare-партнерів, рекламодавців, інвесторів, преси та загальної підтримки.',
    ru: 'Единая точка контакта для семей, healthcare-партнёров, рекламодателей, инвесторов, прессы и общей поддержки.',
  },
  'content.a.destination.for.general.blossom.baby.que.ed1fdfc507': {
    en: 'Ask about early access, the future ecosystem, privacy, accessibility or general support.',
    uk: 'Запитайте про ранній доступ, майбутню екосистему, конфіденційність, доступність або загальну підтримку.',
    ru: 'Спросите о раннем доступе, будущей экосистеме, конфиденциальности, доступности или общей поддержке.',
  },
  'content.placeholder.contact.path.ready.for.the.fut.9b62ec185e': {
    en: 'For family questions, early-access help and general Blossom Baby support.',
    uk: 'Для запитань сімей, допомоги з раннім доступом і загальної підтримки Blossom Baby.',
    ru: 'Для вопросов семей, помощи с ранним доступом и общей поддержки Blossom Baby.',
  },
  'content.a.dedicated.destination.for.clinics.provid.763d9ee04b': {
    en: 'For clinics, doctors, development centers, support services, nutrition and vitamin partners interested in the healthcare ecosystem.',
    uk: 'Для клінік, лікарів, центрів розвитку, служб підтримки, партнерів у сфері харчування та вітамінів, зацікавлених у healthcare-екосистемі.',
    ru: 'Для клиник, врачей, центров развития, служб поддержки, партнёров в сфере питания и витаминов, заинтересованных в healthcare-экосистеме.',
  },
  'content.placeholder.contact.path.for.partnership.a.bc74ecef94': {
    en: 'Tell us about your expertise, organization, region and the families you support.',
    uk: 'Розкажіть про вашу експертизу, організацію, регіон і сім’ї, яким ви допомагаєте.',
    ru: 'Расскажите о вашей экспертизе, организации, регионе и семьях, которым вы помогаете.',
  },
  'content.a.dedicated.destination.for.campaigns.medi.ce43626702': {
    en: 'For responsible campaigns, media-kit requests, educational collaborations and strategic brand partnerships.',
    uk: 'Для відповідальних кампаній, запитів медіакіту, освітніх колаборацій і стратегічних партнерств із брендами.',
    ru: 'Для ответственных кампаний, запросов медиакита, образовательных коллабораций и стратегических партнёрств с брендами.',
  },
  'content.placeholder.contact.path.for.brand.and.med.771d70b9e4': {
    en: 'Share your brand, category, audience and partnership goals.',
    uk: 'Розкажіть про ваш бренд, категорію, аудиторію та цілі партнерства.',
    ru: 'Расскажите о вашем бренде, категории, аудитории и целях партнёрства.',
  },
  'content.a.dedicated.destination.for.qualified.inve.2059ccf4e9': {
    en: 'For investors exploring the product vision, market thesis, operating model and future scale of Blossom Baby.',
    uk: 'Для інвесторів, які вивчають продуктове бачення, ринкову тезу, операційну модель і майбутнє масштабування Blossom Baby.',
    ru: 'Для инвесторов, изучающих продуктовое видение, рыночную гипотезу, операционную модель и будущее масштабирование Blossom Baby.',
  },
  'content.placeholder.contact.path.for.deck.and.meet.6eef7e070c': {
    en: 'Request the current investor overview or propose a focused introductory meeting.',
    uk: 'Запросіть актуальний огляд для інвесторів або запропонуйте предметну ознайомчу зустріч.',
    ru: 'Запросите актуальный обзор для инвесторов или предложите предметную ознакомительную встречу.',
  },
  'content.a.dedicated.destination.for.media.speaking.dce573d58e': {
    en: 'For interviews, company information, speaking opportunities and press materials.',
    uk: 'Для інтерв’ю, інформації про компанію, запрошень до виступів і матеріалів для преси.',
    ru: 'Для интервью, информации о компании, приглашений к выступлениям и материалов для прессы.',
  },
  'content.placeholder.contact.path.for.editorial.and.3b7b288b4f': {
    en: 'Include your publication, deadline, topic and preferred response format.',
    uk: 'Зазначте ваше видання, дедлайн, тему та бажаний формат відповіді.',
    ru: 'Укажите ваше издание, дедлайн, тему и желаемый формат ответа.',
  },
  'content.architecture.placeholder.ready.for.backend.66b1d09b68': {
    en: 'Choose the topic that best matches your request. Your message will be routed to the appropriate Blossom Baby contact path.',
    uk: 'Оберіть тему, яка найкраще відповідає вашому запиту. Повідомлення буде спрямоване до відповідного напряму Blossom Baby.',
    ru: 'Выберите тему, которая лучше всего соответствует вашему запросу. Сообщение будет направлено в соответствующее направление Blossom Baby.',
  },
  'content.contact.area.319561869e': { en: 'How can we help?', uk: 'Чим ми можемо допомогти?', ru: 'Чем мы можем помочь?' },
  'content.submit.inquiry.c0f30ed6d5': { en: 'Send Request', uk: 'Надіслати запит', ru: 'Отправить запрос' },
  'content.submission.delivery.will.be.connected.in.a.89ab542e7d': {
    en: 'By sending this form, you agree that Blossom Baby may use the submitted details to respond to your request.',
    uk: 'Надсилаючи форму, ви погоджуєтеся, що Blossom Baby може використати надані дані для відповіді на ваш запит.',
    ru: 'Отправляя форму, вы соглашаетесь, что Blossom Baby может использовать предоставленные данные для ответа на ваш запрос.',
  },

  // Leia Hub.
  'media.leiaHub.eyebrow': { en: 'Meet Leia', uk: 'Знайомтеся: Leia', ru: 'Знакомьтесь: Leia' },
  'media.leiaHub.title': { en: 'Leia Is Here to', uk: 'Leia створена, щоб', ru: 'Leia создана, чтобы' },
  'media.leiaHub.highlight': { en: 'Explain, Guide and Connect', uk: 'Пояснювати, спрямовувати й об’єднувати', ru: 'Объяснять, направлять и объединять' },
  'media.leiaHub.description': {
    en: 'Leia is the guide and recognizable voice of Blossom Baby — designed to make family knowledge clearer, connect questions with trusted resources and help people navigate the wider ecosystem.',
    uk: 'Leia — провідниця й упізнаваний голос Blossom Baby, створена, щоб робити сімейні знання зрозумілішими, поєднувати запитання з надійними ресурсами та допомагати орієнтуватися в екосистемі.',
    ru: 'Leia — проводник и узнаваемый голос Blossom Baby, созданная, чтобы делать семейные знания понятнее, связывать вопросы с надёжными ресурсами и помогать ориентироваться в экосистеме.',
  },
  'media.leiaHub.who.title': { en: 'A Thoughtful Guide for Family Life', uk: 'Турботлива провідниця у сімейному житті', ru: 'Заботливый проводник в семейной жизни' },
  'media.leiaHub.who.description': {
    en: 'Across articles, conversations, video and audio, Leia keeps the same calm tone, transparent boundaries and connection to trusted Blossom Baby resources.',
    uk: 'У статтях, розмовах, відео й аудіо Leia зберігає спокійний тон, прозорі межі та зв’язок із надійними ресурсами Blossom Baby.',
    ru: 'В статьях, разговорах, видео и аудио Leia сохраняет спокойный тон, прозрачные границы и связь с надёжными ресурсами Blossom Baby.',
  },
  'media.leiaHub.who.teacherDescription': {
    en: 'Turns complex family topics into clear explanations and points to the source behind the information.',
    uk: 'Перетворює складні сімейні теми на зрозумілі пояснення та показує джерело інформації.',
    ru: 'Превращает сложные семейные темы в понятные объяснения и показывает источник информации.',
  },
  'media.leiaHub.who.guideDescription': {
    en: 'Helps families find relevant knowledge, community support and appropriate professional pathways.',
    uk: 'Допомагає сім’ям знаходити доречні знання, підтримку спільноти та відповідні професійні маршрути.',
    ru: 'Помогает семьям находить уместные знания, поддержку сообщества и подходящие профессиональные маршруты.',
  },
  'media.leiaHub.who.voice': { en: 'Blossom Baby Voice', uk: 'Голос Blossom Baby', ru: 'Голос Blossom Baby' },
  'media.leiaHub.who.voiceDescription': {
    en: 'A consistent multilingual voice for future Blossom Baby educational media and official channels.',
    uk: 'Послідовний багатомовний голос майбутніх освітніх медіа та офіційних каналів Blossom Baby.',
    ru: 'Последовательный многоязычный голос будущих образовательных медиа и официальных каналов Blossom Baby.',
  },
  'media.proof.eyebrow': { en: 'Leia Ecosystem', uk: 'Екосистема Leia', ru: 'Экосистема Leia' },
  'media.proof.title': { en: 'One Guide Across Every Format', uk: 'Одна провідниця в різних форматах', ru: 'Один проводник в разных форматах' },
  'media.leiaHub.mediaTitle': { en: 'Explore Leia in the Format You Prefer', uk: 'Відкривайте Leia у зручному форматі', ru: 'Открывайте Leia в удобном формате' },
  'media.videos.description': {
    en: 'Clear visual explanations, conversations and future series for families who prefer to watch and listen.',
    uk: 'Зрозумілі візуальні пояснення, розмови та майбутні серії для сімей, яким зручніше дивитися й слухати.',
    ru: 'Понятные визуальные объяснения, беседы и будущие серии для семей, которым удобнее смотреть и слушать.',
  },
  'media.podcast.description': {
    en: 'Thoughtful audio conversations about pregnancy, early childhood, maternal wellbeing and family life.',
    uk: 'Змістовні аудіорозмови про вагітність, раннє дитинство, добробут мами та сімейне життя.',
    ru: 'Содержательные аудиобеседы о беременности, раннем детстве, благополучии мамы и семейной жизни.',
  },
  'media.articles.description': {
    en: 'A future multilingual library of sourced, reviewed and clearly structured family knowledge.',
    uk: 'Майбутня багатомовна бібліотека сімейних знань із джерелами, перевіркою та зрозумілою структурою.',
    ru: 'Будущая многоязычная библиотека семейных знаний с источниками, проверкой и понятной структурой.',
  },
  'media.empty.videos': {
    en: 'Official Leia videos will appear here after editorial review and channel publication.',
    uk: 'Офіційні відео Leia з’являться тут після редакційної перевірки та публікації в каналах.',
    ru: 'Официальные видео Leia появятся здесь после редакционной проверки и публикации в каналах.',
  },
  'media.leiaHub.popularDescription': {
    en: 'Popular content will be based on verified viewing data and useful family feedback.',
    uk: 'Популярний контент визначатиметься за перевіреними даними переглядів і корисним зворотним зв’язком сімей.',
    ru: 'Популярный контент будет определяться по проверенным данным просмотров и полезной обратной связи семей.',
  },
  'media.empty.articles': {
    en: 'Reviewed Leia articles will appear here when the editorial library opens.',
    uk: 'Перевірені статті Leia з’являться тут після відкриття редакційної бібліотеки.',
    ru: 'Проверенные статьи Leia появятся здесь после открытия редакционной библиотеки.',
  },
  'media.articles.libraryDescription': {
    en: 'Every publication will support clear authorship, sources, review status, categories and related reading.',
    uk: 'Кожна публікація матиме чітке авторство, джерела, статус перевірки, категорії та пов’язані матеріали.',
    ru: 'Каждая публикация будет иметь ясное авторство, источники, статус проверки, категории и связанные материалы.',
  },
  'media.empty.podcasts': {
    en: 'Podcast episodes will appear here after an official feed and reviewed audio are available.',
    uk: 'Епізоди подкасту з’являться тут після підключення офіційного feed і перевірених аудіоматеріалів.',
    ru: 'Эпизоды подкаста появятся здесь после подключения официального feed и проверенных аудиоматериалов.',
  },
  'media.leiaHub.communityDescription': {
    en: 'A future selection of consented, moderated family stories, recurring questions and community learning.',
    uk: 'Майбутня добірка сімейних історій, поширених запитань і знань спільноти — за згодою та з модерацією.',
    ru: 'Будущая подборка семейных историй, частых вопросов и знаний сообщества — с согласия и с модерацией.',
  },
  'media.leiaHub.familyVoicesDescription': {
    en: 'Family voices can be shared with consent and careful privacy protection, never as a substitute for professional advice.',
    uk: 'Голоси сімей можуть публікуватися за згодою та з ретельним захистом приватності, але ніколи не замість професійної поради.',
    ru: 'Голоса семей могут публиковаться с согласия и с тщательной защитой приватности, но никогда не вместо профессионального совета.',
  },
  'media.ask.description': {
    en: 'A future conversation space where Leia can help clarify questions, organize context and point toward trusted knowledge or qualified support.',
    uk: 'Майбутній простір розмов, де Leia допомагатиме уточнювати запитання, впорядковувати контекст і знаходити надійні знання або кваліфіковану підтримку.',
    ru: 'Будущее пространство разговоров, где Leia будет помогать уточнять вопросы, упорядочивать контекст и находить надёжные знания или квалифицированную поддержку.',
  },
  'media.ask.centerDescription': {
    en: 'Typed, voice and future video interactions will share the same safety boundaries, privacy controls and conversation context.',
    uk: 'Текстові, голосові та майбутні відеовзаємодії матимуть спільні правила безпеки, налаштування приватності й контекст розмови.',
    ru: 'Текстовые, голосовые и будущие видеовзаимодействия будут иметь общие правила безопасности, настройки приватности и контекст разговора.',
  },

  // Headline grammar and core-page SEO.
  'content.trusted.care.for.b65bfac8b3': { en: 'Trusted Support for', uk: 'Надійна підтримка для', ru: 'Надёжная поддержка для' },
  'content.every.family.077e2167e8': { en: 'Every Family', uk: 'кожної сім’ї', ru: 'каждой семьи' },
  'content.families.growing.cb604e2f9c': { en: 'Families Grow Stronger', uk: 'Сім’ї стають сильнішими', ru: 'Семьи становятся сильнее' },
  'content.together.a4bc67f330': { en: 'Together', uk: 'разом', ru: 'вместе' },
  'seo.routes.home.description': {
    en: 'Discover the future Blossom Baby family ecosystem for pregnancy, child development, maternal wellbeing, trusted knowledge, community, healthcare pathways and Leia AI.',
    uk: 'Відкрийте майбутню сімейну екосистему Blossom Baby для вагітності, розвитку дитини, добробуту мами, перевірених знань, спільноти, healthcare-маршрутів і Leia AI.',
    ru: 'Откройте будущую семейную экосистему Blossom Baby для беременности, развития ребёнка, благополучия мамы, проверенных знаний, сообщества, healthcare-маршрутов и Leia AI.',
  },
  'seo.routes.healthcare.description': {
    en: 'Explore trusted health education, family observation tools and future partnerships with qualified clinics, doctors and development centers — without diagnosis or treatment promises.',
    uk: 'Дізнайтеся про перевірену медичну освіту, інструменти сімейного спостереження та майбутні партнерства з кваліфікованими клініками, лікарями й центрами розвитку — без обіцянок діагностики чи лікування.',
    ru: 'Узнайте о проверенном медицинском просвещении, инструментах семейного наблюдения и будущих партнёрствах с квалифицированными клиниками, врачами и центрами развития — без обещаний диагностики или лечения.',
  },
  'seo.routes.community.description': {
    en: 'A future family community for parent stories, honest questions, peer support, moderated learning, local groups and shared experience.',
    uk: 'Майбутня сімейна спільнота для батьківських історій, чесних запитань, взаємної підтримки, модерованих знань, локальних груп і спільного досвіду.',
    ru: 'Будущее семейное сообщество для родительских историй, честных вопросов, взаимной поддержки, модерируемых знаний, локальных групп и общего опыта.',
  },
  'seo.routes.knowledge.description': {
    en: 'A sourced family knowledge center for pregnancy, child development, maternal wellbeing and family life, informed by reputable open guidance and international standards.',
    uk: 'Центр сімейних знань із джерелами про вагітність, розвиток дитини, добробут мами та сімейне життя на основі надійних відкритих рекомендацій і міжнародних стандартів.',
    ru: 'Центр семейных знаний с источниками о беременности, развитии ребёнка, благополучии мамы и семейной жизни на основе надёжных открытых рекомендаций и международных стандартов.',
  },
  'seo.routes.advertisers.description': {
    en: 'Responsible partnership opportunities for family brands, clinics, education services, vitamins, child-development centers and useful family products.',
    uk: 'Відповідальні партнерські можливості для сімейних брендів, клінік, освітніх сервісів, вітамінів, центрів розвитку та корисних товарів для сімей.',
    ru: 'Ответственные партнёрские возможности для семейных брендов, клиник, образовательных сервисов, витаминов, центров развития и полезных товаров для семей.',
  },
  'seo.routes.investors.description': {
    en: 'Explore the Blossom Baby vision for scalable family infrastructure combining AI, knowledge, healthcare pathways, community, media and responsible advertising.',
    uk: 'Дізнайтеся про бачення Blossom Baby як масштабованої сімейної інфраструктури, що поєднує AI, знання, healthcare-маршрути, спільноту, медіа та відповідальну рекламу.',
    ru: 'Узнайте о видении Blossom Baby как масштабируемой семейной инфраструктуры, объединяющей AI, знания, healthcare-маршруты, сообщество, медиа и ответственную рекламу.',
  },
  'seo.routes.contact.description': {
    en: 'Contact Blossom Baby about family early access, healthcare partnerships, advertising, investor relations, press, privacy or general support.',
    uk: 'Зв’яжіться з Blossom Baby щодо раннього доступу для сімей, healthcare-партнерств, реклами, відносин з інвесторами, преси, приватності або загальної підтримки.',
    ru: 'Свяжитесь с Blossom Baby по вопросам раннего доступа для семей, healthcare-партнёрств, рекламы, отношений с инвесторами, прессы, приватности или общей поддержки.',
  },
  'seo.routes.leia.description': {
    en: 'Meet Leia, the AI guide and voice of Blossom Baby for clear family knowledge, trusted resources, thoughtful conversations and future multimedia content.',
    uk: 'Познайомтеся з Leia — AI-провідницею та голосом Blossom Baby для зрозумілих сімейних знань, надійних ресурсів, змістовних розмов і майбутнього мультимедійного контенту.',
    ru: 'Познакомьтесь с Leia — AI-проводником и голосом Blossom Baby для понятных семейных знаний, надёжных ресурсов, содержательных разговоров и будущего мультимедийного контента.',
  },
  'content.premium.healthcare.partner.directory.d6323e731d': {
    en: 'Future trusted partner directory', uk: 'Майбутній каталог надійних партнерів', ru: 'Будущий каталог надёжных партнёров'
  },
  'content.limited.early.access.join.now.64b2915662': {
    en: 'Help Shape Blossom Baby — Join Early Access', uk: 'Допоможіть створювати Blossom Baby — приєднуйтеся до раннього доступу', ru: 'Помогите создавать Blossom Baby — присоединяйтесь к раннему доступу'
  },
  'content.performance.analytics.a19534e43c': { en: 'Transparent Measurement', uk: 'Прозоре вимірювання', ru: 'Прозрачное измерение' },
  'content.real.time.campaign.performance.audience.in.57ed231c49': {
    en: 'Clear campaign reporting will be introduced when verified production measurement and consent controls are available.',
    uk: 'Зрозуміла звітність кампаній з’явиться після підключення перевірених production-вимірювань і налаштувань згоди.',
    ru: 'Понятная отчётность кампаний появится после подключения проверенных production-измерений и настроек согласия.',
  },
  'content.our.advertising.team.will.be.in.touch.with.c24fffd871': {
    en: 'Thank you. The Blossom Baby partnership team will review your request and respond using the details provided.',
    uk: 'Дякуємо. Партнерська команда Blossom Baby розгляне ваш запит і відповість за вказаними контактними даними.',
    ru: 'Спасибо. Партнёрская команда Blossom Baby рассмотрит ваш запрос и ответит по указанным контактным данным.',
  },
  'content.primary.interest.eba1ff3ca5': { en: 'Partnership goal', uk: 'Мета партнерства', ru: 'Цель партнёрства' },
  'content.request.media.kit.1950b93ba4': { en: 'Request Partnership Information', uk: 'Запросити інформацію про партнерство', ru: 'Запросить информацию о партнёрстве' },
  'content.healthcare.partnerships.b27b70e779': { en: 'Healthcare Partnerships', uk: 'Healthcare-партнерства', ru: 'Healthcare-партнёрства' },
  'content.healthcare.contact.f3b0b68651': { en: 'For Healthcare Partners', uk: 'Для healthcare-партнерів', ru: 'Для healthcare-партнёров' },
  'content.healthcare.team.5ad01ea311': { en: 'Healthcare Partnerships Team', uk: 'Команда healthcare-партнерств', ru: 'Команда healthcare-партнёрств' },
  'content.advertising.contact.2db19c3501': { en: 'For Brands and Advertisers', uk: 'Для брендів і рекламодавців', ru: 'Для брендов и рекламодателей' },
  'content.investor.contact.b44f7398f9': { en: 'For Investors', uk: 'Для інвесторів', ru: 'Для инвесторов' },
  'content.message.68f4145fee': { en: 'Message', uk: 'Повідомлення', ru: 'Сообщение' },
  'content.email.84add5b295': { en: 'Email', uk: 'Електронна пошта', ru: 'Электронная почта' },
  'media.search.description': {
    en: 'Search by title, topic, category or tag to find relevant Leia content.',
    uk: 'Шукайте за назвою, темою, категорією або тегом, щоб знайти потрібний контент Leia.',
    ru: 'Ищите по названию, теме, категории или тегу, чтобы найти нужный контент Leia.',
  },
  'media.ask.placeholder': {
    en: 'Ask about pregnancy, child development, maternal wellbeing, family life or another supported topic.',
    uk: 'Запитайте про вагітність, розвиток дитини, добробут мами, сімейне життя або іншу підтримувану тему.',
    ru: 'Спросите о беременности, развитии ребёнка, благополучии мамы, семейной жизни или другой поддерживаемой теме.',
  },
  // Home roadmap and trust language: visible figures remain illustrative until validated.
  'content.families.supported.9929a5a156': { en: 'Illustrative future reach', uk: 'Ілюстративне майбутнє охоплення', ru: 'Иллюстративный будущий охват' },
  'content.countries.8467c0d99c': { en: 'Planned markets', uk: 'Заплановані ринки', ru: 'Планируемые рынки' },
  'content.satisfaction.6b04c5a7bb': { en: 'Experience ambition', uk: 'Орієнтир досвіду', ru: 'Ориентир опыта' },
  'content.healthcare.partners.616e743f54': { en: 'Partner ambition', uk: 'Партнерська мета', ru: 'Партнёрская цель' },
  'content.global.reach.45e21bb253': { en: 'Global Roadmap', uk: 'Глобальна дорожня карта', ru: 'Глобальная дорожная карта' },
  'content.growing.across.b5119ffd27': { en: 'Designed for', uk: 'Створено для', ru: 'Создано для' },
  'content.every.continent.1d0c478cd6': { en: 'Families Across Regions', uk: 'сімей у різних регіонах', ru: 'семей в разных регионах' },
  'content.blossom.baby.is.expanding.at.extraordinary.036e0b24b9': {
    en: 'This visual presents an expansion ambition, not current operating results. Launch regions, adoption and partnerships will be reported only with verified data.',
    uk: 'Ця візуалізація показує амбіцію масштабування, а не поточні операційні результати. Регіони запуску, використання та партнерства публікуватимуться лише за підтвердженими даними.',
    ru: 'Эта визуализация показывает амбицию масштабирования, а не текущие операционные результаты. Регионы запуска, использование и партнёрства будут публиковаться только по подтверждённым данным.',
  },
  'content.the.growth.journey.82236447c7': { en: 'Illustrative Expansion Roadmap', uk: 'Ілюстративна дорожня карта масштабування', ru: 'Иллюстративная дорожная карта масштабирования' },
  'content.view.investor.deck.69827480eb': { en: 'Explore the Investor Vision', uk: 'Переглянути бачення для інвесторів', ru: 'Изучить видение для инвесторов' },
  'content.active.families.863862027e': { en: 'Illustrative audience scale', uk: 'Ілюстративний масштаб аудиторії', ru: 'Иллюстративный масштаб аудитории' },
  'content.yoy.growth.1ff2aaaaae': { en: 'Illustrative growth scenario', uk: 'Ілюстративний сценарій зростання', ru: 'Иллюстративный сценарий роста' },
  'content.target.families.2030.35d141ee21': { en: 'Long-term reach hypothesis', uk: 'Гіпотеза довгострокового охоплення', ru: 'Гипотеза долгосрочного охвата' },
  'content.total.addressable.market.a9b6ec7d14': { en: 'Market hypothesis to validate', uk: 'Ринкова гіпотеза для перевірки', ru: 'Рыночная гипотеза для проверки' },
  'content.current.yoy.growth.b9f4e03976': { en: 'Illustrative growth model', uk: 'Ілюстративна модель зростання', ru: 'Иллюстративная модель роста' },
  'content.current.active.users.6844f1a5de': { en: 'Illustrative adoption model', uk: 'Ілюстративна модель використання', ru: 'Иллюстративная модель использования' },
  'content.the.convergence.of.family.tech.healthcare..5685a63a23': {
    en: 'The opportunity spans family technology, trusted knowledge, healthcare pathways, community and responsible partnerships. Market figures shown below are illustrative hypotheses pending sourced validation.',
    uk: 'Можливість охоплює сімейні технології, перевірені знання, healthcare-маршрути, спільноту та відповідальні партнерства. Ринкові показники нижче є ілюстративними гіпотезами до перевірки джерелами.',
    ru: 'Возможность охватывает семейные технологии, проверенные знания, healthcare-маршруты, сообщество и ответственные партнёрства. Рыночные показатели ниже являются иллюстративными гипотезами до проверки источниками.',
  },
  'content.labels.gdprCompliant': { en: 'Privacy & GDPR Readiness', uk: 'Готовність до privacy та GDPR', ru: 'Готовность к privacy и GDPR' },
  'content.full.compliance.with.eu.data.protection.re.d5ddffcd27': {
    en: 'Designed around consent, data minimization and user rights; formal compliance claims require completed legal review.',
    uk: 'Проєктується навколо згоди, мінімізації даних і прав користувачів; формальні заяви потребують завершеної юридичної перевірки.',
    ru: 'Проектируется вокруг согласия, минимизации данных и прав пользователей; формальные заявления требуют завершённой юридической проверки.',
  },
  'content.end.to.end.encryption.24c2ac416a': { en: 'Secure Data Design', uk: 'Безпечний дизайн даних', ru: 'Безопасный дизайн данных' },
  'content.military.grade.encryption.for.all.health.d.9e86723ad2': {
    en: 'Security controls and encryption requirements will be documented and independently reviewed before production claims are made.',
    uk: 'Вимоги до безпеки та шифрування будуть задокументовані й незалежно перевірені до появи production-заяв.',
    ru: 'Требования к безопасности и шифрованию будут задокументированы и независимо проверены до появления production-заявлений.',
  },
  'content.medical.advisory.board.ca631ddb90': { en: 'Clinical Review Planning', uk: 'Планування клінічної перевірки', ru: 'Планирование клинической проверки' },
  'content.12.leading.physicians.and.pediatricians.63712cfb92': {
    en: 'Health-related educational content is intended to follow a documented review process with qualified contributors.',
    uk: 'Освітній контент про здоров’я має проходити документований процес перевірки за участю кваліфікованих фахівців.',
    ru: 'Образовательный контент о здоровье должен проходить документированный процесс проверки с участием квалифицированных специалистов.',
  },
  'content.labels.isoCertified': { en: 'Security Standards Roadmap', uk: 'Дорожня карта стандартів безпеки', ru: 'Дорожная карта стандартов безопасности' },
  'content.international.information.security.standar.60b8941d22': {
    en: 'Relevant security standards will guide the roadmap; certification will be stated only after it is formally achieved.',
    uk: 'Відповідні стандарти безпеки визначатимуть дорожню карту; про сертифікацію буде заявлено лише після її офіційного отримання.',
    ru: 'Соответствующие стандарты безопасности будут определять дорожную карту; о сертификации будет заявлено только после её официального получения.',
  },
  'content.healthcare.regulated.f1fd74db60': { en: 'Regional Compliance Planning', uk: 'Планування регіональної відповідності', ru: 'Планирование регионального соответствия' },
  'content.compliant.with.healthcare.regulations.in.4.60ba43e7ea': {
    en: 'Regional legal and healthcare requirements will be assessed before each market launch.',
    uk: 'Регіональні юридичні та healthcare-вимоги оцінюватимуться до запуску на кожному ринку.',
    ru: 'Региональные юридические и healthcare-требования будут оцениваться до запуска на каждом рынке.',
  },
  'content.labels.whoPartnership': { en: 'WHO Public Guidance', uk: 'Відкриті рекомендації WHO', ru: 'Открытые рекомендации WHO' },
  'content.labels.unicefFamilyInitiative': { en: 'UNICEF Public Resources', uk: 'Відкриті ресурси UNICEF', ru: 'Открытые ресурсы UNICEF' },
  'content.your.family.s.data.is.sacred.to.us.we.ve.b.8f1dd105a0': {
    en: 'Family trust must be earned through transparent choices, careful data handling, clear limits and evidence — not assumed through unsupported badges or claims.',
    uk: 'Довіру сімей потрібно заслужити прозорим вибором, дбайливою роботою з даними, чіткими межами та доказами — а не непідтвердженими відзнаками чи заявами.',
    ru: 'Доверие семей нужно заслужить прозрачным выбором, бережной работой с данными, ясными границами и доказательствами — а не неподтверждёнными значками или заявлениями.',
  },
};

function parseCatalog(file) {
  const source = fs.readFileSync(file, 'utf8');
  const json = source.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
  if (!json) throw new Error(`Unable to parse ${file}`);
  return JSON.parse(json);
}

for (const [contentLocale, directory] of Object.entries(locales)) {
  const file = path.join(root, `src/translations/${directory}/messages.ts`);
  const messages = parseCatalog(file);
  for (const [key, localized] of Object.entries(copy)) {
    if (!(key in messages)) throw new Error(`Missing existing translation key: ${key}`);
    messages[key] = localized[contentLocale];
  }
  fs.writeFileSync(
    file,
    `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`,
  );
}

console.log(`Updated ${Object.keys(copy).length} core content keys for EN, UK and RU`);
