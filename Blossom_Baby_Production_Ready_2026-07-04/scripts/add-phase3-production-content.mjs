import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const directories = { en: 'en', uk: 'ua', ru: 'ru' };

const updates = {
  'phase3.metrics.languages': { en: 'Supported languages', uk: 'Підтримуваних мов', ru: 'Поддерживаемых языков' },
  'phase3.metrics.coreJourneys': { en: 'Core public journeys', uk: 'Ключових публічних напрямів', ru: 'Ключевых публичных направлений' },
  'phase3.metrics.ecosystem': { en: 'Connected ecosystem', uk: 'Об’єднана екосистема', ru: 'Единая экосистема' },
  'phase3.metrics.referenceLocales': { en: 'Reference content languages', uk: 'Еталонні мови контенту', ru: 'Эталонных языка контента' },
  'phase3.status.roadmap': { en: 'Roadmap', uk: 'План розвитку', ru: 'План развития' },
  'phase3.status.foundation': { en: 'Foundation', uk: 'Фундамент', ru: 'Фундамент' },
  'phase3.status.planned': { en: 'Planned', uk: 'Заплановано', ru: 'Запланировано' },
  'phase3.roadmap.languageFoundation': { en: 'Language readiness', uk: 'Мовна готовність', ru: 'Языковая готовность' },
  'phase3.roadmap.referenceContent': { en: 'Reference content', uk: 'Еталонний контент', ru: 'Эталонный контент' },
  'phase3.roadmap.partnerReadiness': { en: 'Partner readiness', uk: 'Готовність партнерств', ru: 'Готовность партнёрств' },
  'phase3.roadmap.earlyAccess': { en: 'Early access learning', uk: 'Навчання на ранньому доступі', ru: 'Обучение на раннем доступе' },
  'phase3.roadmap.regionalLearning': { en: 'Regional learning', uk: 'Вивчення регіону', ru: 'Изучение региона' },
  'phase3.roadmap.responsibleScale': { en: 'Responsible scale', uk: 'Відповідальне масштабування', ru: 'Ответственное масштабирование' },
  'phase3.roadmap.now': { en: 'Now', uk: 'Зараз', ru: 'Сейчас' },
  'phase3.roadmap.next': { en: 'Next', uk: 'Далі', ru: 'Далее' },
  'phase3.roadmap.then': { en: 'Then', uk: 'Потім', ru: 'Затем' },
  'phase3.roadmap.later': { en: 'Later', uk: 'Згодом', ru: 'Позже' },
  'phase3.market.research': { en: 'Research', uk: 'Дослідження', ru: 'Исследование' },
  'phase3.market.sourceReview': { en: 'Source review', uk: 'Перевірка джерел', ru: 'Проверка источников' },
  'phase3.market.beforePublication': { en: 'Before publication', uk: 'До публікації', ru: 'До публикации' },
  'phase3.principles.consent': { en: 'Consent', uk: 'Згода', ru: 'Согласие' },
  'phase3.principles.context': { en: 'Context', uk: 'Контекст', ru: 'Контекст' },
  'phase3.principles.trust': { en: 'Trust', uk: 'Довіра', ru: 'Доверие' },
  'phase3.principles.clarity': { en: 'Clarity', uk: 'Ясність', ru: 'Ясность' },
  'phase3.principles.safety': { en: 'Safety', uk: 'Безпека', ru: 'Безопасность' },
  'phase3.principles.support': { en: 'Support', uk: 'Підтримка', ru: 'Поддержка' },
  'phase3.principles.local': { en: 'Local', uk: 'Поруч', ru: 'Рядом' },
  'phase3.community.principleSafety': { en: 'Community spaces should be moderated, respectful and designed to protect personal information.', uk: 'Простори спільноти мають бути модерованими, поважними та захищати особисту інформацію.', ru: 'Пространства сообщества должны модерироваться, сохранять уважение и защищать личную информацию.' },
  'phase3.community.principleLocal': { en: 'Local groups can help families find relevant connection without exposing precise private location data.', uk: 'Локальні групи можуть допомагати сім’ям знаходити доречні знайомства без розкриття точних приватних геоданих.', ru: 'Локальные группы могут помогать семьям находить полезные связи без раскрытия точных приватных геоданных.' },
  'phase3.community.principleBoundaries': { en: 'Expert contributions add context, while personal stories remain clearly separate from medical advice.', uk: 'Експертні матеріали додають контекст, а особисті історії чітко відокремлюються від медичних порад.', ru: 'Экспертные материалы добавляют контекст, а личные истории чётко отделяются от медицинских советов.' },
  'phase3.problem.overload': { en: 'Too much', uk: 'Надлишок', ru: 'Избыток' },
  'phase3.problem.access': { en: 'Hard to navigate', uk: 'Складний шлях', ru: 'Сложный путь' },
  'phase3.problem.isolation': { en: 'Often unseen', uk: 'Часто непомітна', ru: 'Часто незаметна' },
  'phase3.problem.stress': { en: 'Shared load', uk: 'Спільне навантаження', ru: 'Общая нагрузка' },
  'phase3.preview.pregnancyDay': { en: 'Illustrative day view', uk: 'Приклад перегляду дня', ru: 'Пример обзора дня' },
  'phase3.preview.sizeExample': { en: 'Development reference', uk: 'Орієнтир розвитку', ru: 'Ориентир развития' },
  'phase3.preview.appointment': { en: 'Upcoming professional visit', uk: 'Майбутня консультація', ru: 'Предстоящая консультация' },
  'phase3.preview.observation': { en: 'Add a family observation', uk: 'Додати сімейне спостереження', ru: 'Добавить семейное наблюдение' },
  'phase3.preview.recently': { en: 'Recently logged', uk: 'Нещодавно додано', ru: 'Недавно добавлено' },
  'phase3.preview.dailySummary': { en: 'Daily summary', uk: 'Підсумок дня', ru: 'Итоги дня' },
  'phase3.preview.trend': { en: 'Personal trend', uk: 'Особистий тренд', ru: 'Личный тренд' },
  'phase3.preview.familyNote': { en: 'Family note', uk: 'Сімейна нотатка', ru: 'Семейная заметка' },
  'phase3.preview.familyQuestion': { en: '“What should I observe?”', uk: '«На що варто звернути увагу?»', ru: '«На что стоит обратить внимание?»' },
  'phase3.preview.leiaAnswer': { en: '“I can help organize the context…”', uk: '«Я допоможу впорядкувати контекст…»', ru: '«Я помогу упорядочить контекст…»' },
  'phase3.preview.boundary': { en: 'Educational guidance', uk: 'Освітня інформація', ru: 'Образовательная информация' },
  'phase3.preview.source': { en: 'Source shown clearly', uk: 'Джерело вказано чітко', ru: 'Источник указан ясно' },
  'content.trusted.by.364add40a3': { en: 'Designed for ', uk: 'Створено для ', ru: 'Создано для ' },
  'content.2m.families.b1a933dd21': { en: 'real family life', uk: 'реального сімейного життя', ru: 'реальной семейной жизни' },

  'media.leiaHub.who.teacher': { en: 'Knowledge Assistant', uk: 'Помічниця зі знань', ru: 'Помощник по знаниям' },
  'media.leiaHub.who.guide': { en: 'AI Guide', uk: 'AI-провідниця', ru: 'AI-проводник' },
  'media.leiaHub.explore': { en: 'Explore Leia', uk: 'Відкрийте Leia', ru: 'Познакомьтесь с Leia' },
  'media.leiaHub.communityHighlights': { en: 'Community Highlights', uk: 'Добірка спільноти', ru: 'Подборка сообщества' },

  'content.a.dedicated.architecture.for.clinics.provi.362e6aa604': {
    en: 'A trusted space connecting families with reviewed health information, practical observation tools and qualified healthcare partners.',
    uk: 'Надійний простір, що поєднує сім’ї з перевіреною інформацією про здоров’я, практичними інструментами спостереження та кваліфікованими медичними партнерами.',
    ru: 'Надёжное пространство, объединяющее семьи, проверенную информацию о здоровье, практические инструменты наблюдения и квалифицированных медицинских партнёров.',
  },
  'content.connected.healthcare.benefits.de5d0ce5f4': { en: 'Connected Healthcare Benefits', uk: 'Переваги взаємодії з фахівцями', ru: 'Преимущества взаимодействия со специалистами' },
  'content.provider.program.391e423a3d': { en: 'Partner Program', uk: 'Партнерська програма', ru: 'Партнёрская программа' },
  'content.application.b291beb879': { en: 'Partnership Request', uk: 'Заявка на партнерство', ru: 'Заявка на партнёрство' },
  'content.provider.interest.and.qualification.journe.9a3f7b89e3': { en: 'Tell us about your organization, expertise and participation goals.', uk: 'Розкажіть про організацію, експертизу та цілі участі.', ru: 'Расскажите об организации, экспертизе и целях участия.' },
  'content.onboarding.8d49e065a3': { en: 'Thoughtful Onboarding', uk: 'Продумане підключення', ru: 'Продуманное подключение' },
  'content.network.setup.and.service.configuration.pa.1d2780b9d6': { en: 'Review standards, service information and family-safe communication together.', uk: 'Разом узгодьте стандарти перевірки, інформацію про послуги та безпечну комунікацію із сім’ями.', ru: 'Вместе согласуйте стандарты проверки, информацию об услугах и безопасную коммуникацию с семьями.' },
  'content.ongoing.collaboration.and.support.structur.ac6376524d': { en: 'Build an ongoing relationship around quality, feedback and responsible support.', uk: 'Розвивайте постійну співпрацю навколо якості, зворотного зв’язку та відповідальної підтримки.', ru: 'Развивайте постоянное сотрудничество вокруг качества, обратной связи и ответственной поддержки.' },

  'content.pregnancy.journeys.af8d16ff18': { en: 'Pregnancy Stories', uk: 'Історії вагітності', ru: 'Истории беременности' },
  'content.growing.families.f327a3a00c': { en: 'Growing Families', uk: 'Сім’ї, що зростають', ru: 'Растущие семьи' },
  'content.community.benefits.2e931dd033': { en: 'Community Benefits', uk: 'Що дає спільнота', ru: 'Что даёт сообщество' },
  'content.connection.6512ee1541': { en: 'Connection', uk: 'Зв’язок', ru: 'Связь' },

  'content.contact.b37456c453': { en: 'Contact', uk: 'Контакти', ru: 'Контакты' },
  'content.right.team.cbacd98d4a': { en: 'Right Team', uk: 'потрібною командою', ru: 'нужной командой' },
  'content.dedicated.contact.paths.for.families.healt.763b5664ed': { en: 'One contact point for families, healthcare partners, advertisers, investors, press and general support.', uk: 'Єдина точка контакту для сімей, медичних партнерів, рекламодавців, інвесторів, преси та загальної підтримки.', ru: 'Единая точка контакта для семей, медицинских партнёров, рекламодателей, инвесторов, прессы и общей поддержки.' },
  'content.healthcare.contact.f3b0b68651': { en: 'For Healthcare Partners', uk: 'Для медичних партнерів', ru: 'Для медицинских партнёров' },
  'content.healthcare.partnerships.b27b70e779': { en: 'Healthcare Partnerships', uk: 'Медичні партнерства', ru: 'Медицинские партнёрства' },
  'content.healthcare.team.5ad01ea311': { en: 'Healthcare Partnerships Team', uk: 'Команда медичних партнерств', ru: 'Команда медицинских партнёрств' },
  'content.press.contact.c7f1fb0dfa': { en: 'Press Contact', uk: 'Для преси', ru: 'Для прессы' },
  'content.advertising.38b5b5f67e': { en: 'Advertising', uk: 'Реклама', ru: 'Реклама' },
  'content.75.billion.51d0e3bc50': { en: 'Family Ecosystem', uk: 'Сімейної екосистеми', ru: 'Семейной экосистемы' },
  'content.diversified.revenue.model.0b8ff1efd6': { en: 'Potential Business Model', uk: 'Потенційна бізнес-модель', ru: 'Потенциальная бизнес-модель' },
  'content.blossom.baby.s.multi.layered.business.mode.7a58274cab': { en: 'These are possible business-model layers, shown as an illustrative planning mix rather than current revenue or a financial forecast.', uk: 'Це можливі рівні бізнес-моделі, показані як ілюстративний план, а не поточний дохід чи фінансовий прогноз.', ru: 'Это возможные уровни бизнес-модели, показанные как иллюстративный план, а не текущая выручка или финансовый прогноз.' },
  'content.active.families.863862027e': { en: 'Permission first', uk: 'Спочатку згода', ru: 'Сначала согласие' },
  'content.premium.engaged.audience.f177b11297': { en: 'Family data is never a shortcut to relevance.', uk: 'Сімейні дані не є коротким шляхом до релевантності.', ru: 'Семейные данные не являются коротким путём к релевантности.' },
  'content.daily.app.usage.2550ab29c8': { en: 'Life-stage relevance', uk: 'Доречність до життєвого етапу', ru: 'Уместность для жизненного этапа' },
  'content.industry.leading.engagement.0bf66747d7': { en: 'Useful placement matters more than interruption.', uk: 'Корисне розміщення важливіше за переривання.', ru: 'Полезное размещение важнее прерывания.' },
  'content.purchase.intent.9cfe5d655e': { en: 'Family-safe environment', uk: 'Безпечне сімейне середовище', ru: 'Безопасная семейная среда' },
  'content.of.pregnant.women.researching.3e53e5c812': { en: 'Trust and clear boundaries guide every partnership.', uk: 'Довіра й чіткі межі визначають кожне партнерство.', ru: 'Доверие и ясные границы определяют каждое партнёрство.' },
  'content.avg.family.spend.7188db8046': { en: 'Transparent reporting', uk: 'Прозора звітність', ru: 'Прозрачная отчётность' },
  'content.on.baby.products.in.year.1.d69155d9e4': { en: 'Only verified measurement will be presented as performance.', uk: 'Лише перевірені вимірювання подаватимуться як результати.', ru: 'Только проверенные измерения будут представлены как результаты.' },
  'content.partners.aa16f0e59d': { en: 'Partner standard', uk: 'Стандарт партнерства', ru: 'Стандарт партнёрства' },
  'content.avg.growth.dbbd5b3e55': { en: 'Family context', uk: 'Сімейний контекст', ru: 'Семейный контекст' },
  'content.partner.rating.4f7eaceed6': { en: 'Clear boundaries', uk: 'Чіткі межі', ru: 'Ясные границы' },
  'content.blossom.baby.has.sent.us.340.new.patient.r.1af57fc6ec': { en: 'Clinical decisions remain with qualified professionals; Blossom Baby supports preparation, context and responsible pathways to care.', uk: 'Клінічні рішення залишаються за кваліфікованими фахівцями; Blossom Baby допомагає з підготовкою, контекстом і відповідальними маршрутами до допомоги.', ru: 'Клинические решения остаются за квалифицированными специалистами; Blossom Baby помогает с подготовкой, контекстом и ответственными маршрутами к помощи.' },
  'content.dr.anna.kowalska.f0b228c926': { en: 'Clinical Responsibility', uk: 'Клінічна відповідальність', ru: 'Клиническая ответственность' },
  'content.labels.obGynWarsawMedicalCenter': { en: 'Healthcare partnership principle', uk: 'Принцип медичного партнерства', ru: 'Принцип медицинского партнёрства' },
  'content.our.pediatric.practice.has.grown.28.since..fb6c45dc5f': { en: 'Leia can help organize observations and suggest professional follow-up, but never diagnose, prescribe or replace an examination.', uk: 'Leia може допомагати впорядковувати спостереження й радити професійну консультацію, але не встановлює діагнозів, не призначає лікування й не замінює огляд.', ru: 'Leia может помогать упорядочивать наблюдения и советовать профессиональную консультацию, но не ставит диагнозы, не назначает лечение и не заменяет осмотр.' },
  'content.dr.maria.shevchenko.24335475fa': { en: 'Professional Boundaries', uk: 'Професійні межі', ru: 'Профессиональные границы' },
  'content.pediatrician.kyiv.family.clinic.bb65e505a7': { en: 'Leia safety principle', uk: 'Принцип безпеки Leia', ru: 'Принцип безопасности Leia' },
  'content.members.1cb449c112': { en: 'Moderated spaces', uk: 'Модеровані простори', ru: 'Модерируемые пространства' },
  'content.daily.conversations.8bb698e9e9': { en: 'Peer connection', uk: 'Підтримка рівних', ru: 'Поддержка равных' },
  'content.countries.8467c0d99c': { en: 'Local groups', uk: 'Локальні групи', ru: 'Локальные группы' },
  'content.feel.supported.dabc0a602b': { en: 'Consented stories', uk: 'Історії за згодою', ru: 'Истории с согласия' },
  'content.olena.m.3988c34f59': { en: 'Safe by Design', uk: 'Безпека за задумом', ru: 'Безопасность по замыслу' },
  'content.kyiv.ukraine.f0e58b7019': { en: 'Community principle', uk: 'Принцип спільноти', ru: 'Принцип сообщества' },
  'content.baby.6.weeks.old.498ec6a957': { en: 'Moderation', uk: 'Модерація', ru: 'Модерация' },
  'content.karolina.w.c7af7c8bdd': { en: 'Local with Privacy', uk: 'Локально й приватно', ru: 'Локально и приватно' },
  'content.warsaw.poland.aa19a98c4e': { en: 'Community principle', uk: 'Принцип спільноти', ru: 'Принцип сообщества' },
  'content.baby.8.months.old.509749bfbb': { en: 'Data minimization', uk: 'Мінімізація даних', ru: 'Минимизация данных' },
  'content.thomas.k.1db08ab9d1': { en: 'Clear Boundaries', uk: 'Чіткі межі', ru: 'Ясные границы' },
  'content.berlin.germany.45087614a9': { en: 'Community principle', uk: 'Принцип спільноти', ru: 'Принцип сообщества' },
  'content.dad.of.twins.b5e286213a': { en: 'Expert context', uk: 'Експертний контекст', ru: 'Экспертный контекст' },
  'content.join.e0d73143de': { en: 'Help Shape the', uk: 'Допоможіть створити', ru: 'Помогите создать' },
  'content.2.million.families.d779157093': { en: 'Future Family Community', uk: 'майбутню сімейну спільноту', ru: 'будущее семейное сообщество' },
  'content.join.200.verified.healthcare.providers.alr.6f15480611': { en: 'Help shape a future partner network built around clear standards, qualified care and responsible family support.', uk: 'Допоможіть створити майбутню партнерську мережу з чіткими стандартами, кваліфікованою допомогою та відповідальною підтримкою сімей.', ru: 'Помогите создать будущую партнёрскую сеть с ясными стандартами, квалифицированной помощью и ответственной поддержкой семей.' },
  'content.millions.of.parents.sharing.the.same.journ.52af017139': { en: 'A future community for honest questions, moderated family stories, local connection and support that respects professional boundaries.', uk: 'Майбутня спільнота для чесних запитань, модерованих сімейних історій, локальних знайомств і підтримки з повагою до професійних меж.', ru: 'Будущее сообщество для честных вопросов, модерируемых семейных историй, локальных связей и поддержки с уважением к профессиональным границам.' },
  'content.of.parents.feel.overwhelmed.by.online.heal.c79dd2eb83': { en: 'Conflicting information can make family decisions harder.', uk: 'Суперечлива інформація може ускладнювати сімейні рішення.', ru: 'Противоречивая информация может усложнять семейные решения.' },
  'content.wait.more.than.2.weeks.for.pediatric.appoi.d3238ee5d2': { en: 'Families need clearer routes to the right qualified support.', uk: 'Сім’ям потрібні зрозуміліші маршрути до належної кваліфікованої допомоги.', ru: 'Семьям нужны более понятные маршруты к подходящей квалифицированной помощи.' },
  'content.mothers.experience.postpartum.depression.0951317bc4': { en: 'Maternal wellbeing deserves visible, compassionate support and professional pathways.', uk: 'Добробут мами потребує помітної, турботливої підтримки та професійних маршрутів.', ru: 'Благополучие мамы требует заметной, бережной поддержки и профессиональных маршрутов.' },
  'content.of.couples.report.relationship.strain.in.y.c1de9d15c6': { en: 'Family wellbeing includes partners, routines, communication and shared responsibility.', uk: 'Добробут сім’ї охоплює партнерів, звички, комунікацію та спільну відповідальність.', ru: 'Благополучие семьи включает партнёров, привычки, общение и общую ответственность.' },
};

function readMessages(file) {
  const source = fs.readFileSync(file, 'utf8');
  const json = source.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
  if (!json) throw new Error(`Unable to parse ${file}`);
  return JSON.parse(json);
}

for (const [locale, directory] of Object.entries(directories)) {
  const file = path.join(root, `src/translations/${directory}/messages.ts`);
  const messages = readMessages(file);
  for (const [key, values] of Object.entries(updates)) messages[key] = values[locale];
  fs.writeFileSync(file, `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`);
}

// Keep the legacy partially translated catalogs structurally complete. These
// values intentionally remain English until their editorial translation pass.
for (const directory of ['pl', 'de', 'es']) {
  const file = path.join(root, `src/translations/${directory}/messages.ts`);
  const messages = readMessages(file);
  for (const [key, values] of Object.entries(updates)) {
    if (key.startsWith('phase3.') && !(key in messages)) messages[key] = values.en;
  }
  fs.writeFileSync(file, `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`);
}

console.log(`Applied ${Object.keys(updates).length} Phase 3 production-content updates for EN, UK and RU.`);
