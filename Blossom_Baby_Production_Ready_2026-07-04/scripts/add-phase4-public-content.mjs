import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tri = (en, uk, ru) => ({ en, uk, ru });
const updates = {
  'phase4.articles.read': tri('Read article', 'Читати статтю', 'Читать статью'),
  'phase4.media.comingSoon': tri('Coming soon', 'Незабаром', 'Скоро'),
  'phase4.media.editorial': tri('Editorial', 'Редакційний матеріал', 'Редакционный материал'),
  'phase4.media.readOverview': tri('Read overview', 'Читати огляд', 'Читать обзор'),
  'phase4.earlyAccess.readiness': tri('Public launch foundation', 'Фундамент публічного запуску', 'Фундамент публичного запуска'),
  'phase4.earlyAccess.open': tri('Early access applications are open', 'Заявки на ранній доступ відкриті', 'Заявки на ранний доступ открыты'),
  'phase4.leiaRoadmap.contentFoundation': tri('Trusted content and safety foundation', 'Фундамент надійного контенту й безпеки', 'Фундамент надёжного контента и безопасности'),
  'phase4.leiaRoadmap.voiceExploration': tri('Accessible voice experience exploration', 'Дослідження доступного голосового досвіду', 'Исследование доступного голосового опыта'),
  'phase4.leiaRoadmap.professionalPathways': tri('Clear professional care pathways', 'Зрозумілі маршрути до професійної допомоги', 'Понятные маршруты к профессиональной помощи'),
  'phase4.leiaRoadmap.observationTools': tri('Family-controlled observation tools', 'Керовані сім’єю інструменти спостереження', 'Управляемые семьёй инструменты наблюдения'),
  'phase4.leiaRoadmap.multilingualMedia': tri('Multilingual family media', 'Багатомовні сімейні медіа', 'Многоязычные семейные медиа'),

  'media.videos.description': tri('Visual explainers and calm conversations about pregnancy, baby development, maternal wellbeing and family life.', 'Візуальні пояснення й спокійні розмови про вагітність, розвиток дитини, добробут мами та сімейне життя.', 'Визуальные объяснения и спокойные разговоры о беременности, развитии ребёнка, благополучии мамы и семейной жизни.'),
  'media.videos.trendingDescription': tri('A starting collection shaped around recurring family questions; popularity will be shown only when verified viewing data exists.', 'Стартова добірка навколо частих сімейних запитань; популярність відображатиметься лише за перевіреними даними переглядів.', 'Стартовая подборка вокруг частых семейных вопросов; популярность будет показана только при наличии проверенных данных просмотров.'),
  'media.videos.categoriesDescription': tri('Browse pregnancy, baby care, motherhood, healthcare, family, sleep, development, technology and AI topics.', 'Переглядайте теми вагітності, догляду за дитиною, материнства, здоров’я, сім’ї, сну, розвитку, технологій та AI.', 'Просматривайте темы беременности, ухода за ребёнком, материнства, здоровья, семьи, сна, развития, технологий и AI.'),
  'media.videos.playlistsDescription': tri('Topic-based collections make the upcoming video library easier to explore.', 'Тематичні добірки допомагають зручно досліджувати майбутню відеотеку.', 'Тематические подборки помогают удобно исследовать будущую видеотеку.'),
  'media.shorts.description': tri('Short, focused explainers that turn one family question into one clear idea.', 'Короткі зосереджені пояснення: одне сімейне запитання — одна зрозуміла думка.', 'Короткие сфокусированные объяснения: один семейный вопрос — одна понятная мысль.'),
  'media.podcast.description': tri('Thoughtful conversations about family life, trusted knowledge and the ecosystem Blossom Baby is building.', 'Змістовні розмови про сімейне життя, надійні знання та екосистему, яку створює Blossom Baby.', 'Содержательные разговоры о семейной жизни, надёжных знаниях и экосистеме, которую создаёт Blossom Baby.'),
  'media.podcast.platformsDescription': tri('Episodes will be connected to major podcast platforms when production audio and feeds are ready.', 'Епізоди з’являться на основних подкаст-платформах, коли будуть готові аудіо та стрічки.', 'Эпизоды появятся на основных подкаст-платформах, когда будут готовы аудио и ленты.'),
  'media.articles.description': tri('Editorial notes about Leia, her boundaries, trusted sources and her role across Blossom Baby.', 'Редакційні матеріали про Leia, її межі, надійні джерела та роль у Blossom Baby.', 'Редакционные материалы о Leia, её границах, надёжных источниках и роли в Blossom Baby.'),
  'media.about.whoDescription': tri('Leia is the consistent AI family guide and knowledge assistant across Blossom Baby. She explains, organizes and connects; she does not diagnose or replace professionals.', 'Leia — послідовна AI-провідниця й помічниця зі знань у Blossom Baby. Вона пояснює, впорядковує та поєднує, але не встановлює діагнозів і не замінює фахівців.', 'Leia — последовательный AI-проводник и помощник по знаниям в Blossom Baby. Она объясняет, упорядочивает и связывает, но не ставит диагнозы и не заменяет специалистов.'),
  'media.timeline.description': tri('The public story of Leia: from a clear family need to a multilingual guide with transparent safety boundaries.', 'Публічна історія Leia: від зрозумілої сімейної потреби до багатомовної провідниці з прозорими межами безпеки.', 'Публичная история Leia: от понятной семейной потребности до многоязычного проводника с прозрачными границами безопасности.'),
  'media.timeline.learningDescription': tri('Leia is designed around reviewed knowledge, source visibility, family context, multilingual clarity and safety rules.', 'Leia створюється навколо перевірених знань, видимих джерел, сімейного контексту, багатомовної ясності та правил безпеки.', 'Leia создаётся вокруг проверенных знаний, видимых источников, семейного контекста, многоязычной ясности и правил безопасности.'),
  'media.timeline.languagesDescription': tri('The localization foundation supports 26 languages, with EN, UK and RU serving as the first editorial reference layer.', 'Локалізаційний фундамент підтримує 26 мов, а EN, UK і RU є першим еталонним редакційним шаром.', 'Локализационный фундамент поддерживает 26 языков, а EN, UK и RU служат первым эталонным редакционным слоем.'),
  'content.future.ready.article.and.guide.categories..eb139d5f52': tri('Start with practical, sourced guidance for the first trimester, pregnancy nutrition and knowing when professional assessment should not wait.', 'Почніть із практичних матеріалів із джерелами про перший триместр, харчування та ситуації, коли професійний огляд не варто відкладати.', 'Начните с практических материалов с источниками о первом триместре, питании и ситуациях, когда профессиональный осмотр нельзя откладывать.'),
  'content.a.content.destination.for.development.feed.8455997bc8': tri('Understand newborn sleep, early feeding signals and development milestones without turning ranges into deadlines.', 'Дізнайтеся про сон новонародженого, ранні сигнали годування та етапи розвитку без перетворення діапазонів на дедлайни.', 'Узнайте о сне новорождённого, ранних сигналах кормления и этапах развития без превращения диапазонов в дедлайны.'),
  'content.a.content.destination.for.recovery.mental..e3deb4756e': tri('Support maternal recovery, emotional wellbeing and the right to ask for practical or professional help.', 'Підтримуйте відновлення мами, емоційне самопочуття та право просити практичної чи професійної допомоги.', 'Поддерживайте восстановление мамы, эмоциональное самочувствие и право просить практической или профессиональной помощи.'),
  'content.a.content.destination.for.relationships.ro.4b1e4aa7ea': tri('Prepare together, share support during pregnancy and build calm routines that can flex with real family life.', 'Готуйтеся разом, розділяйте підтримку під час вагітності та створюйте спокійні ритуали, гнучкі до реального сімейного життя.', 'Готовьтесь вместе, разделяйте поддержку во время беременности и создавайте спокойные ритуалы, гибкие к реальной семейной жизни.'),
  'content.first.access.to.leia.ai.companion.features.9b1f5e59ad': tri('Early product and Leia experience updates', 'Ранні оновлення продукту й досвіду Leia', 'Ранние обновления продукта и опыта Leia'),
  'content.lifetime.founding.member.pricing.3f2a07b241': tri('Clear notice before any future paid offer', 'Завчасне повідомлення про будь-яку майбутню платну пропозицію', 'Заблаговременное уведомление о любом будущем платном предложении'),
  'content.direct.input.on.product.development.97a79da7a0': tri('Opportunities to share family feedback', 'Можливість ділитися відгуками сім’ї', 'Возможность делиться обратной связью семьи'),
  'content.exclusive.community.group.access.dcf56b08b5': tri('Updates about moderated community pilots', 'Новини про пілотні модеровані спільноти', 'Новости о пилотных модерируемых сообществах'),
  'content.premium.healthcare.partner.directory.d6323e731d': tri('Updates about reviewed healthcare partnerships', 'Новини про перевірені медичні партнерства', 'Новости о проверенных медицинских партнёрствах'),
  'content.monthly.expert.q.a.sessions.1b82ea96d9': tri('Invitations to future editorial and expert sessions', 'Запрошення на майбутні редакційні та експертні зустрічі', 'Приглашения на будущие редакционные и экспертные встречи'),
  'content.join.50.000.families.on.the.priority.waitl.99829eaa87': tri('Request early access to follow product progress, new public content and opportunities to help shape a responsible family ecosystem.', 'Подайте заявку на ранній доступ, щоб стежити за розвитком продукту, новими публічними матеріалами та можливостями допомогти створити відповідальну сімейну екосистему.', 'Подайте заявку на ранний доступ, чтобы следить за развитием продукта, новыми публичными материалами и возможностями помочь создать ответственную семейную экосистему.'),
  'content.join.50.000.families.who.are.building.a.be.2db06e2355': tri('Join the families, professionals and partners helping shape a clearer, more connected future for family support.', 'Приєднуйтеся до сімей, фахівців і партнерів, які допомагають створити зрозуміліше й цілісніше майбутнє сімейної підтримки.', 'Присоединяйтесь к семьям, специалистам и партнёрам, которые помогают создать более понятное и связное будущее семейной поддержки.'),
  'content.free.forever.for.founding.members.41b1406c8c': tri('No payment is required to request access', 'Для заявки не потрібна оплата', 'Для заявки не требуется оплата'),
  'content.founding.member.50.244.5219e13a3e': tri('Early access request received', 'Заявку на ранній доступ отримано', 'Заявка на ранний доступ получена'),
  'content.our.founder.herself.a.new.mother.experienc.2c93d6e85a': tri('The idea begins with a common family problem: important knowledge, observations, support and professional pathways are scattered across too many places.', 'Ідея починається з поширеної сімейної проблеми: важливі знання, спостереження, підтримка й професійні маршрути розпорошені між надто багатьма місцями.', 'Идея начинается с распространённой семейной проблемы: важные знания, наблюдения, поддержка и профессиональные маршруты разбросаны по слишком многим местам.'),
  'content.after.12.months.of.research.speaking.to.1..c28a3502ef': tri('Blossom Baby takes shape as one family ecosystem with Leia connecting clear knowledge, practical tools, community and qualified human support.', 'Blossom Baby набуває форми єдиної сімейної екосистеми, де Leia поєднує зрозумілі знання, практичні інструменти, спільноту й кваліфіковану людську підтримку.', 'Blossom Baby принимает форму единой семейной экосистемы, где Leia связывает понятные знания, практические инструменты, сообщество и квалифицированную человеческую поддержку.'),
  'content.assembled.a.world.class.team.of.ai.enginee.5964203ec1': tri('The foundation focuses on localization, public content, responsible AI boundaries, privacy, SEO and clear routes for families and partners.', 'Фундамент зосереджений на локалізації, публічному контенті, відповідальних межах AI, приватності, SEO та зрозумілих маршрутах для сімей і партнерів.', 'Фундамент сосредоточен на локализации, публичном контенте, ответственных границах AI, приватности, SEO и понятных маршрутах для семей и партнёров.'),
  'content.launched.beta.with.50.000.families.across..4e5a7fafe2': tri('Early access is prepared to gather real feedback without presenting projected adoption as an achieved result.', 'Ранній доступ готується для збору реального зворотного зв’язку без подання прогнозованого використання як досягнутого результату.', 'Ранний доступ готовится для сбора реальной обратной связи без представления прогнозируемого использования как достигнутого результата.'),
  'content.scaling.to.47.countries.partnering.with.he.7c660d6793': tri('A 26-language foundation supports responsible regional learning. Availability and active partnerships will be reported only with verified evidence.', 'Фундамент із 26 мов підтримує відповідальне вивчення регіонів. Доступність і активні партнерства повідомлятимуться лише за підтвердженими даними.', 'Фундамент из 26 языков поддерживает ответственное изучение регионов. Доступность и активные партнёрства будут сообщаться только по подтверждённым данным.'),
  'content.connect.with.thousands.of.expectant.and.ne.add133594b': tri('Create a responsible path for families to understand your services and decide when professional care is appropriate.', 'Створіть відповідальний шлях, щоб сім’ї могли зрозуміти ваші послуги й вирішити, коли доречна професійна допомога.', 'Создайте ответственный путь, чтобы семьи могли понять ваши услуги и решить, когда уместна профессиональная помощь.'),
  'content.gain.the.blossom.baby.verified.badge.a.mar.eede3204c5': tri('Participation standards are intended to make qualifications, services and boundaries easier for families to understand.', 'Стандарти участі мають зробити кваліфікацію, послуги й межі зрозумілішими для сімей.', 'Стандарты участия должны сделать квалификацию, услуги и границы понятнее для семей.'),
  'content.apply.for.blossom.baby.healthcare.partners.efa0be319e': tri('Tell us about your organization, qualifications, region and the families you support. The team will share the current review pathway.', 'Розкажіть про організацію, кваліфікацію, регіон і сім’ї, яким ви допомагаєте. Команда поділиться актуальним процесом розгляду.', 'Расскажите об организации, квалификации, регионе и семьях, которым вы помогаете. Команда поделится актуальным процессом рассмотрения.'),
  'content.expected.combined.reach.ed33a3ffa5': tri('Audience and campaign claims will be published only from ', 'Дані про аудиторію й кампанії публікуватимуться лише на основі ', 'Данные об аудитории и кампаниях будут публиковаться только на основе '),
  'content.140m.families.by.2030.7a74a5310c': tri('verified, consent-aware measurement', 'перевірених вимірювань із повагою до згоди', 'проверенных измерений с уважением к согласию'),
  'content.premium.cpm.rates.full.analytics.dashboard.e083f50f1f': tri(' with transparent reporting.', ' із прозорою звітністю.', ' с прозрачной отчётностью.'),
  'content.24.7.availability.c49bb55f76': tri('Consistent Access', 'Послідовний доступ', 'Последовательный доступ'),
  'content.leia.never.sleeps.whether.it.s.a.3am.feedi.60c17b933b': tri('Leia is designed to keep educational context organized when families return, while urgent needs always belong with human emergency services.', 'Leia створюється, щоб зберігати освітній контекст для наступного звернення сім’ї, тоді як термінові потреби завжди належать людським екстреним службам.', 'Leia создаётся, чтобы сохранять образовательный контекст для следующего обращения семьи, тогда как срочные потребности всегда относятся к человеческим экстренным службам.'),
  'content.predictive.intelligence.8733d3cc81': tri('Observation Patterns', 'Закономірності спостережень', 'Закономерности наблюдений'),
  'content.leia.anticipates.what.you.need.before.you..38a02ca052': tri('With family consent, Leia can help summarize repeated observations and prepare questions without predicting a diagnosis or outcome.', 'За згодою сім’ї Leia може підсумовувати повторювані спостереження й готувати запитання без прогнозування діагнозу чи результату.', 'С согласия семьи Leia может подводить итог повторяющимся наблюдениям и готовить вопросы без прогнозирования диагноза или результата.'),
  'content.millions.of.pregnancy.and.parenting.data.p.99378b42bf': tri('Reputable open pregnancy and family guidance', 'Надійні відкриті рекомендації про вагітність і сім’ю', 'Надёжные открытые рекомендации о беременности и семье'),
  'content.peer.reviewed.pediatric.and.obstetric.rese.7ac1447f94': tri('Reviewed pediatric and obstetric educational sources', 'Перевірені освітні джерела з педіатрії та акушерства', 'Проверенные образовательные источники по педиатрии и акушерству'),
  'content.real.world.family.stories.and.outcomes.6dc20bbba1': tri('Consented family context kept separate from medical evidence', 'Сімейний контекст за згодою, відокремлений від медичних доказів', 'Семейный контекст с согласия, отделённый от медицинских доказательств'),
  'content.medical.guidelines.from.40.countries.7a63c3e055': tri('Regional guidance reviewed before local publication', 'Регіональні рекомендації, перевірені до локальної публікації', 'Региональные рекомендации, проверенные до локальной публикации'),
  'content.emotional.intelligence.frameworks.d39c40f619': tri('Clear language, empathy and explicit safety boundaries', 'Зрозуміла мова, емпатія й чіткі межі безпеки', 'Понятный язык, эмпатия и ясные границы безопасности'),
  'content.medical.safety.layer.b9d3c6740a': tri('Healthcare Safety Boundaries', 'Межі безпеки у питаннях здоров’я', 'Границы безопасности в вопросах здоровья'),
  'content.every.health.response.is.filtered.through..be3090a6a6': tri('Health-related explanations should show sources, uncertainty and when qualified professional care is appropriate.', 'Пояснення про здоров’я мають показувати джерела, невизначеність і ситуації, коли доречна кваліфікована професійна допомога.', 'Объяснения о здоровье должны показывать источники, неопределённость и ситуации, когда уместна квалифицированная профессиональная помощь.'),
  'content.fluent.in.6.languages.with.cultural.contex.72bc50a602': tri('A 26-language foundation with EN, UK and RU as the first editorial reference layer.', 'Фундамент із 26 мов, де EN, UK і RU є першим еталонним редакційним шаром.', 'Фундамент из 26 языков, где EN, UK и RU являются первым эталонным редакционным слоем.'),
  'content.leia.is.analyzing.887442bf1d': tri('Leia is organizing', 'Leia впорядковує', 'Leia упорядочивает'),
  'content.your.last.7.days.of.health.data.f6ffbe1352': tri('The family notes you choose to keep', 'Сімейні нотатки, які ви вирішили зберігати', 'Семейные заметки, которые вы решили хранить'),
  'content.millions.of.families.supporting.each.other.077e3f8896': tri('Moderated family connection, consented stories and local support designed with clear privacy and professional boundaries.', 'Модеровані сімейні зв’язки, історії за згодою й локальна підтримка з чіткими межами приватності та професійної допомоги.', 'Модерируемые семейные связи, истории с согласия и локальная поддержка с ясными границами приватности и профессиональной помощи.'),
  'content.new.parents.face.10.000.parenting.articles.012289e85d': tri('Families often meet conflicting articles, confident opinions and unreliable social posts when they need one clear next step.', 'Сім’ї часто стикаються із суперечливими статтями, впевненими думками й ненадійними дописами саме тоді, коли потрібен один зрозумілий наступний крок.', 'Семьи часто сталкиваются с противоречивыми статьями, уверенными мнениями и ненадёжными публикациями именно тогда, когда нужен один понятный следующий шаг.'),
  'content.2025.blossom.baby.made.with.6ffda7530d': tri('© 2026 Blossom Baby. Made with', '© 2026 Blossom Baby. Створено з', '© 2026 Blossom Baby. Создано с'),
  'content.leia.isn.t.built.on.generic.ai.models.she..1f69634cef': tri('Leia’s public knowledge direction is built around transparent sources, multilingual clarity and explicit safety boundaries:', 'Публічний напрям знань Leia будується навколо прозорих джерел, багатомовної ясності та чітких меж безпеки:', 'Публичное направление знаний Leia строится вокруг прозрачных источников, многоязычной ясности и чётких границ безопасности:'),
  'content.speak.naturally.to.leia.she.understands.co.75d13cf9d9': tri('A future voice interface should make family questions easier to express while keeping sources and limitations visible.', 'Майбутній голосовий інтерфейс має полегшувати формулювання сімейних запитань, зберігаючи видимими джерела й обмеження.', 'Будущий голосовой интерфейс должен облегчать формулирование семейных вопросов, сохраняя видимыми источники и ограничения.'),
  'content.leia.learns.your.family.s.unique.patterns..701ed95e40': tri('With clear consent, Leia can organize chosen family context and repeated observations without turning them into a diagnosis.', 'За чіткої згоди Leia може впорядковувати обраний сімейний контекст і повторювані спостереження, не перетворюючи їх на діагноз.', 'С ясного согласия Leia может упорядочивать выбранный семейный контекст и повторяющиеся наблюдения, не превращая их в диагноз.'),
  'content.doctor.network.appointment.booking.medical.5fc8903836': tri('Qualified professional pathways, reviewed service information, family observations and appointment preparation', 'Маршрути до кваліфікованих фахівців, перевірена інформація про послуги, сімейні спостереження й підготовка до консультації', 'Маршруты к квалифицированным специалистам, проверенная информация об услугах, семейные наблюдения и подготовка к консультации'),
  'content.doctor.directory.9fff452eb4': tri('Provider information', 'Інформація про фахівців', 'Информация о специалистах'),
  'content.appointment.booking.013e321e04': tri('Care pathways', 'Маршрути допомоги', 'Маршруты помощи'),
  'content.health.records.8061bb6bf8': tri('Family-controlled observations', 'Спостереження під контролем сім’ї', 'Наблюдения под контролем семьи'),
  'content.medical.q.a.4a1f6baf13': tri('Sourced health education', 'Освітні матеріали про здоров’я з джерелами', 'Образовательные материалы о здоровье с источниками'),
  'content.expand.your.patient.reach.65d2072818': tri('Help Families Understand Your Services', 'Допоможіть сім’ям зрозуміти ваші послуги', 'Помогите семьям понять ваши услуги'),
  'content.verified.partner.status.a2b77fb26a': tri('Transparent Partner Information', 'Прозора інформація про партнерів', 'Прозрачная информация о партнёрах'),
  'content.labels.aiPoweredReferrals': tri('Guided Professional Pathways', 'Керовані маршрути до фахівців', 'Понятные маршруты к специалистам'),
  'content.leia.intelligently.matches.patients.to.the.f63811a0e4': tri('Leia can help a family clarify the kind of qualified support they are looking for without making a clinical decision.', 'Leia може допомогти сім’ї уточнити, якої кваліфікованої підтримки вона шукає, не ухвалюючи клінічних рішень.', 'Leia может помочь семье уточнить, какую квалифицированную поддержку она ищет, не принимая клинических решений.'),
  'content.digital.integration.916b2f342f': tri('Interoperability Planning', 'Планування сумісності', 'Планирование совместимости'),
  'content.seamlessly.integrate.your.appointment.syst.71d40d6673': tri('Future integrations will require consent, security review and clear responsibility between systems before launch.', 'Майбутні інтеграції потребуватимуть згоди, перевірки безпеки й чіткого розподілу відповідальності між системами до запуску.', 'Будущие интеграции потребуют согласия, проверки безопасности и ясного распределения ответственности между системами до запуска.'),

  'phase4.ask.examplesEyebrow': tri('Try asking', 'Спробуйте запитати', 'Попробуйте спросить'),
  'phase4.ask.examplesTitle': tri('Questions Leia Can Help Organize', 'Запитання, які Leia допоможе впорядкувати', 'Вопросы, которые Leia поможет упорядочить'),
  'phase4.ask.examplesDescription': tri('Leia can clarify a topic, help prepare questions and point toward trusted knowledge or qualified support.', 'Leia може уточнити тему, допомогти підготувати запитання та спрямувати до надійних знань або кваліфікованої підтримки.', 'Leia может прояснить тему, помочь подготовить вопросы и направить к надёжным знаниям или квалифицированной поддержке.'),
  'phase4.ask.examplePregnancy': tri('“What should I note before my pregnancy appointment?”', '«Що занотувати перед консультацією під час вагітності?»', '«Что записать перед консультацией во время беременности?»'),
  'phase4.ask.examplePregnancyDescription': tri('Organize dates, symptoms, medicines and questions without trying to diagnose the cause.', 'Упорядкуйте дати, симптоми, ліки та запитання без спроб самостійно визначити причину.', 'Упорядочьте даты, симптомы, лекарства и вопросы без попыток самостоятельно определить причину.'),
  'phase4.ask.exampleBaby': tri('“Which sleep signals have I noticed this week?”', '«Які сигнали сну я помітила цього тижня?»', '«Какие сигналы сна я заметила на этой неделе?»'),
  'phase4.ask.exampleBabyDescription': tri('Turn everyday observations into a clear summary for yourself or a qualified professional.', 'Перетворіть щоденні спостереження на зрозумілий підсумок для себе або кваліфікованого фахівця.', 'Превратите повседневные наблюдения в понятное резюме для себя или квалифицированного специалиста.'),
  'phase4.ask.exampleFamily': tri('“How can we make our evening routine calmer?”', '«Як зробити наш вечірній ритуал спокійнішим?»', '«Как сделать наш вечерний ритуал спокойнее?»'),
  'phase4.ask.exampleFamilyDescription': tri('Explore small, flexible changes that fit the family rather than a perfect universal schedule.', 'Розгляньте невеликі гнучкі зміни, що підходять вашій сім’ї, а не ідеальному універсальному графіку.', 'Рассмотрите небольшие гибкие изменения, подходящие вашей семье, а не идеальному универсальному графику.'),
  'phase4.ask.safetyEyebrow': tri('Safety boundaries', 'Межі безпеки', 'Границы безопасности'),
  'phase4.ask.safetyTitle': tri('What Ask Leia Is — and Is Not', 'Що таке Ask Leia — і чим він не є', 'Что такое Ask Leia — и чем он не является'),
  'phase4.ask.safetyDescription': tri('Ask Leia is an educational preparation space. It is not an emergency service, diagnostic system or replacement for professional care.', 'Ask Leia — освітній простір для підготовки. Це не екстрена служба, не діагностична система й не заміна професійної допомоги.', 'Ask Leia — образовательное пространство для подготовки. Это не экстренная служба, не диагностическая система и не замена профессиональной помощи.'),
  'phase4.ask.safetyEducation': tri('Educational support', 'Освітня підтримка', 'Образовательная поддержка'),
  'phase4.ask.safetyEducationDescription': tri('Leia can explain general information and show the source or boundary behind it.', 'Leia може пояснювати загальну інформацію та показувати її джерело або межі.', 'Leia может объяснять общую информацию и показывать её источник или границы.'),
  'phase4.ask.safetyProfessional': tri('Professional pathways', 'Маршрути до фахівців', 'Маршруты к специалистам'),
  'phase4.ask.safetyProfessionalDescription': tri('When a question needs individual assessment, Leia should guide the family toward a qualified professional.', 'Коли питання потребує індивідуальної оцінки, Leia має спрямувати сім’ю до кваліфікованого фахівця.', 'Когда вопрос требует индивидуальной оценки, Leia должна направить семью к квалифицированному специалисту.'),
  'phase4.ask.safetyEmergency': tri('Emergencies stay human', 'Екстрені ситуації залишаються людськими', 'Экстренные ситуации остаются человеческими'),
  'phase4.ask.safetyEmergencyDescription': tri('Urgent or dangerous situations require local emergency services, not an AI conversation.', 'Термінові або небезпечні ситуації потребують місцевих екстрених служб, а не розмови з AI.', 'Срочные или опасные ситуации требуют местных экстренных служб, а не разговора с AI.'),
  'phase4.ask.ctaTitle': tri('Help Shape a Safer Ask Leia', 'Допоможіть створити безпечніший Ask Leia', 'Помогите создать более безопасный Ask Leia'),
  'phase4.ask.ctaDescription': tri('Join early access to share the questions, boundaries and explanations families need most.', 'Приєднуйтеся до раннього доступу, щоб поділитися запитаннями, межами й поясненнями, яких сім’ям бракує найбільше.', 'Присоединяйтесь к раннему доступу, чтобы поделиться вопросами, границами и объяснениями, которых семьям не хватает больше всего.'),
};

const media = {
  videos: {
    'newborn-sleep-signals': tri('Understanding Newborn Sleep Signals', 'Як розуміти сигнали сну новонародженого', 'Как понимать сигналы сна новорождённого'),
    'pregnancy-questions': tri('Questions Worth Writing Down During Pregnancy', 'Запитання, які варто записати під час вагітності', 'Вопросы, которые стоит записать во время беременности'),
    'maternal-recovery': tri('Supporting Maternal Recovery with Care', 'Турботлива підтримка відновлення мами', 'Бережная поддержка восстановления мамы'),
    'flexible-family-routines': tri('Family Routines That Can Flex', 'Гнучкі сімейні ритуали', 'Гибкие семейные ритуалы'),
    'professional-care-signals': tri('When a Concern Needs Professional Care', 'Коли занепокоєння потребує професійної допомоги', 'Когда беспокойство требует профессиональной помощи'),
    'connected-family-journey': tri('Inside the Connected Blossom Baby Journey', 'Як поєднується шлях Blossom Baby', 'Как соединяется путь Blossom Baby'),
  },
  shorts: {
    'why-newborns-cry': tri('Why Newborns Cry', 'Чому плачуть новонароджені', 'Почему плачут новорождённые'),
    'pregnancy-myths': tri('Pregnancy Myths in 60 Seconds', 'Міфи про вагітність за 60 секунд', 'Мифы о беременности за 60 секунд'),
    'what-leia-is-learning': tri('What Leia Is Learning', 'Чого навчається Leia', 'Чему учится Leia'),
    'baby-sleep-signals': tri('Baby Sleep Signals', 'Сигнали сну дитини', 'Сигналы сна ребёнка'),
    'mom-recovery': tri('Mom Recovery Deserves Time', 'Відновлення мами потребує часу', 'Восстановлению мамы нужно время'),
    'family-routines': tri('One Calm Family Routine', 'Один спокійний сімейний ритуал', 'Один спокойный семейный ритуал'),
    'when-to-call-a-doctor': tri('When to Call a Doctor', 'Коли телефонувати лікарю', 'Когда звонить врачу'),
    'connected-journey': tri('How Blossom Baby Connects the Journey', 'Як Blossom Baby поєднує шлях сім’ї', 'Как Blossom Baby соединяет путь семьи'),
  },
  podcasts: {
    'welcome-to-blossom-baby': tri('Welcome to Blossom Baby', 'Ласкаво просимо до Blossom Baby', 'Добро пожаловать в Blossom Baby'),
    'what-leia-is-learning': tri('What Leia Is Learning', 'Чого навчається Leia', 'Чему учится Leia'),
    'pregnancy-without-panic': tri('Pregnancy Without Panic', 'Вагітність без паніки', 'Беременность без паники'),
    'first-weeks-with-baby': tri('The First Weeks with Baby', 'Перші тижні з дитиною', 'Первые недели с ребёнком'),
    'supporting-mothers': tri('Supporting Mothers', 'Підтримка мам', 'Поддержка мам'),
    'building-family-ecosystem': tri('Building a Family Ecosystem', 'Створення сімейної екосистеми', 'Создание семейной экосистемы'),
  },
  articles: {
    'who-is-leia': tri('Who Is Leia?', 'Хто така Leia?', 'Кто такая Leia?'),
    'what-leia-can-and-cannot-do': tri('What Leia Can and Cannot Do', 'Що Leia може і чого не може', 'Что Leia может и чего не может'),
    'trusted-sources': tri('How Leia Learns from Trusted Sources', 'Як Leia навчається з надійних джерел', 'Как Leia учится на надёжных источниках'),
    'why-leia-does-not-replace-doctors': tri('Why Leia Does Not Replace Doctors', 'Чому Leia не замінює лікарів', 'Почему Leia не заменяет врачей'),
    'how-leia-supports-families': tri('How Leia Supports Families', 'Як Leia підтримує сім’ї', 'Как Leia поддерживает семьи'),
    'future-of-blossom-baby-media': tri('The Future of Blossom Baby Media', 'Майбутнє медіа Blossom Baby', 'Будущее медиа Blossom Baby'),
  },
};

for (const [kind, items] of Object.entries(media)) {
  for (const [id, title] of Object.entries(items)) {
    const prefix = `phase4.media.${kind}.${id}`;
    updates[`${prefix}.title`] = title;
    const descriptions = kind === 'articles'
      ? tri('A clear editorial note about Leia’s role, sources and safety boundaries.', 'Зрозумілий редакційний матеріал про роль Leia, джерела та межі безпеки.', 'Понятный редакционный материал о роли Leia, источниках и границах безопасности.')
      : tri('A calm starter topic prepared for the Blossom Baby public media library.', 'Спокійна стартова тема для публічної медіатеки Blossom Baby.', 'Спокойная стартовая тема для публичной медиатеки Blossom Baby.');
    updates[`${prefix}.description`] = descriptions;
    if (kind === 'articles') {
      updates[`${prefix}.body`] = tri(
        'Leia is designed to explain trusted information, organize family context and make professional pathways easier to find. Her limits are explicit: she does not diagnose, prescribe treatment or replace qualified human care.',
        'Leia створюється, щоб пояснювати перевірену інформацію, впорядковувати сімейний контекст і полегшувати пошук професійної допомоги. Її межі чіткі: вона не встановлює діагнозів, не призначає лікування й не замінює кваліфікованої людської допомоги.',
        'Leia создаётся, чтобы объяснять проверенную информацию, упорядочивать семейный контекст и облегчать поиск профессиональной помощи. Её границы ясны: она не ставит диагнозы, не назначает лечение и не заменяет квалифицированную человеческую помощь.',
      );
    }
  }
}

const specificDescriptions = {
  videos: {
    'newborn-sleep-signals': tri('A visual guide to tired signals, fragmented newborn sleep and safe-sleep questions for a professional.', 'Візуальний путівник сигналами втоми, переривчастим сном і запитаннями про безпечний сон до фахівця.', 'Визуальный путеводитель по сигналам усталости, прерывистому сну и вопросам о безопасном сне к специалисту.'),
    'pregnancy-questions': tri('How to prepare dates, observations, medicines and questions before a pregnancy appointment.', 'Як підготувати дати, спостереження, перелік ліків і запитання до консультації під час вагітності.', 'Как подготовить даты, наблюдения, список лекарств и вопросы к консультации во время беременности.'),
    'maternal-recovery': tri('A compassionate look at rest, physical recovery, emotional check-ins and asking for help.', 'Турботливий погляд на відпочинок, фізичне відновлення, емоційний стан і прохання про допомогу.', 'Бережный взгляд на отдых, физическое восстановление, эмоциональное состояние и просьбы о помощи.'),
    'flexible-family-routines': tri('Small anchors that help family days feel understandable without demanding a perfect schedule.', 'Невеликі опори, що роблять сімейні дні зрозумілішими без вимоги ідеального графіка.', 'Небольшие опоры, которые делают семейные дни понятнее без требования идеального расписания.'),
    'professional-care-signals': tri('How to organize a concern and recognize when qualified or urgent human care should not wait.', 'Як упорядкувати занепокоєння й зрозуміти, коли кваліфіковану або термінову допомогу не варто відкладати.', 'Как упорядочить беспокойство и понять, когда квалифицированную или срочную помощь нельзя откладывать.'),
    'connected-family-journey': tri('See how knowledge, observations, community and professional pathways can connect around one family journey.', 'Подивіться, як знання, спостереження, спільнота й професійні маршрути поєднуються навколо шляху сім’ї.', 'Посмотрите, как знания, наблюдения, сообщество и профессиональные маршруты соединяются вокруг пути семьи.'),
  },
  shorts: {
    'why-newborns-cry': tri('A quick look at crying as communication, not a verdict on the parent.', 'Коротко про плач як спосіб комунікації, а не оцінку батьків.', 'Коротко о плаче как способе общения, а не оценке родителей.'),
    'pregnancy-myths': tri('A source-first way to pause before accepting a confident pregnancy claim.', 'Як зупинитися й перевірити джерело, перш ніж прийняти впевнене твердження про вагітність.', 'Как остановиться и проверить источник, прежде чем принять уверенное утверждение о беременности.'),
    'what-leia-is-learning': tri('How source quality, languages, context and safety boundaries shape Leia.', 'Як якість джерел, мови, контекст і межі безпеки формують Leia.', 'Как качество источников, языки, контекст и границы безопасности формируют Leia.'),
    'baby-sleep-signals': tri('Three gentle signals that may show a baby is becoming tired.', 'Три делікатні сигнали, що можуть означати втому дитини.', 'Три мягких сигнала, которые могут означать усталость ребёнка.'),
    'mom-recovery': tri('A reminder that recovery has no single timetable and support belongs in the plan.', 'Нагадування: відновлення не має єдиного графіка, а підтримка є частиною плану.', 'Напоминание: у восстановления нет единого графика, а поддержка является частью плана.'),
    'family-routines': tri('One repeatable evening anchor that can survive an imperfect day.', 'Одна повторювана вечірня опора, що витримує неідеальний день.', 'Одна повторяемая вечерняя опора, которая выдерживает неидеальный день.'),
    'when-to-call-a-doctor': tri('Why a new, worsening or worrying change deserves qualified attention.', 'Чому нова, сильніша або тривожна зміна заслуговує на увагу фахівця.', 'Почему новое, усиливающееся или тревожное изменение заслуживает внимания специалиста.'),
    'connected-journey': tri('Pregnancy, baby, mother and family support shown as one connected path.', 'Вагітність, дитина, мама й сімейна підтримка як один пов’язаний шлях.', 'Беременность, ребёнок, мама и семейная поддержка как один связанный путь.'),
  },
  podcasts: {
    'welcome-to-blossom-baby': tri('The product vision, the families it serves and why Blossom Baby is more than one app.', 'Бачення продукту, сім’ї, для яких він створюється, і чому Blossom Baby — більше ніж один застосунок.', 'Видение продукта, семьи, для которых он создаётся, и почему Blossom Baby — больше чем одно приложение.'),
    'what-leia-is-learning': tri('A transparent conversation about sources, languages, feedback and Leia’s limits.', 'Прозора розмова про джерела, мови, зворотний зв’язок і межі Leia.', 'Прозрачный разговор об источниках, языках, обратной связи и границах Leia.'),
    'pregnancy-without-panic': tri('How clear information and professional pathways can reduce noise without promising certainty.', 'Як зрозуміла інформація й професійні маршрути зменшують шум без обіцянок повної певності.', 'Как понятная информация и профессиональные маршруты уменьшают шум без обещаний полной уверенности.'),
    'first-weeks-with-baby': tri('Sleep, feeding, recovery and the everyday reality of becoming a family.', 'Сон, годування, відновлення й щоденна реальність становлення сім’ї.', 'Сон, кормление, восстановление и повседневная реальность становления семьи.'),
    'supporting-mothers': tri('Practical support, emotional wellbeing and making maternal needs visible.', 'Практична підтримка, емоційне самопочуття та видимість потреб мами.', 'Практическая поддержка, эмоциональное самочувствие и видимость потребностей мамы.'),
    'building-family-ecosystem': tri('Why knowledge, community, media, AI and qualified care work better when connected responsibly.', 'Чому знання, спільнота, медіа, AI та кваліфікована допомога краще працюють у відповідальному зв’язку.', 'Почему знания, сообщество, медиа, AI и квалифицированная помощь лучше работают в ответственной связи.'),
  },
};

for (const [kind, items] of Object.entries(specificDescriptions)) {
  for (const [id, description] of Object.entries(items)) {
    updates[`phase4.media.${kind}.${id}.description`] = description;
  }
}

const articleBodies = {
  'who-is-leia': tri('Leia is the recognizable AI guide and knowledge assistant across Blossom Baby. She turns complex family topics into clear explanations, organizes questions and connects people with trusted resources while keeping her identity and limits consistent.', 'Leia — впізнавана AI-провідниця й помічниця зі знань у Blossom Baby. Вона перетворює складні сімейні теми на зрозумілі пояснення, впорядковує запитання та поєднує людей із надійними ресурсами, зберігаючи послідовну роль і межі.', 'Leia — узнаваемый AI-проводник и помощник по знаниям в Blossom Baby. Она превращает сложные семейные темы в понятные объяснения, упорядочивает вопросы и связывает людей с надёжными ресурсами, сохраняя последовательную роль и границы.'),
  'what-leia-can-and-cannot-do': tri('Leia can explain general educational information, summarize family observations and suggest useful questions. She cannot diagnose, prescribe, promise outcomes, provide emergency care or replace an examination by a qualified professional.', 'Leia може пояснювати загальну освітню інформацію, підсумовувати сімейні спостереження й пропонувати корисні запитання. Вона не може встановлювати діагнози, призначати лікування, обіцяти результат, надавати екстрену допомогу чи замінювати огляд фахівця.', 'Leia может объяснять общую образовательную информацию, подводить итог семейным наблюдениям и предлагать полезные вопросы. Она не может ставить диагнозы, назначать лечение, обещать результат, оказывать экстренную помощь или заменять осмотр специалиста.'),
  'trusted-sources': tri('Leia’s knowledge direction starts with reputable open guidance, international standards and reviewed regional sources. Source visibility, dates, local context and editorial review matter more than a confident-sounding answer.', 'Напрям знань Leia починається з надійних відкритих рекомендацій, міжнародних стандартів і перевірених регіональних джерел. Видимість джерела, дата, місцевий контекст і редакційна перевірка важливіші за впевнене звучання відповіді.', 'Направление знаний Leia начинается с надёжных открытых рекомендаций, международных стандартов и проверенных региональных источников. Видимость источника, дата, местный контекст и редакционная проверка важнее уверенного звучания ответа.'),
  'why-leia-does-not-replace-doctors': tri('Family context can make a professional conversation more prepared, but it cannot replace clinical judgment, examination or access to urgent care. Leia’s responsible role is to clarify, organize and guide toward qualified human support.', 'Сімейний контекст допомагає краще підготуватися до професійної розмови, але не замінює клінічного рішення, огляду чи екстреної допомоги. Відповідальна роль Leia — пояснювати, впорядковувати й спрямовувати до кваліфікованої людської підтримки.', 'Семейный контекст помогает лучше подготовиться к профессиональному разговору, но не заменяет клинического решения, осмотра или экстренной помощи. Ответственная роль Leia — объяснять, упорядочивать и направлять к квалифицированной человеческой поддержке.'),
  'how-leia-supports-families': tri('Leia can help families keep questions, milestones, routines and observations understandable across changing life stages. Her value is continuity: one calm guide connecting knowledge, community and appropriate professional pathways.', 'Leia може допомагати сім’ям зрозуміло зберігати запитання, етапи, ритуали й спостереження на різних життєвих стадіях. Її цінність — послідовність: одна спокійна провідниця між знаннями, спільнотою та професійними маршрутами.', 'Leia может помогать семьям понятно хранить вопросы, этапы, ритуалы и наблюдения на разных жизненных стадиях. Её ценность — последовательность: один спокойный проводник между знаниями, сообществом и профессиональными маршрутами.'),
  'future-of-blossom-baby-media': tri('Blossom Baby media is being shaped as a multilingual public library of articles, video, short explainers, podcasts and community learning. Quality will depend on editorial review, source clarity, consent and honest status labels.', 'Медіа Blossom Baby створюються як багатомовна публічна бібліотека статей, відео, коротких пояснень, подкастів і знань спільноти. Якість залежатиме від редакційної перевірки, зрозумілих джерел, згоди й чесних статусів.', 'Медиа Blossom Baby создаются как многоязычная публичная библиотека статей, видео, коротких объяснений, подкастов и знаний сообщества. Качество будет зависеть от редакционной проверки, понятных источников, согласия и честных статусов.'),
};
for (const [id, body] of Object.entries(articleBodies)) updates[`phase4.media.articles.${id}.body`] = body;

function readMessages(file) {
  const source = fs.readFileSync(file, 'utf8');
  const json = source.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
  if (!json) throw new Error(`Unable to parse ${file}`);
  return JSON.parse(json);
}

for (const [locale, directory] of Object.entries({ en: 'en', uk: 'ua', ru: 'ru' })) {
  const file = path.join(root, `src/translations/${directory}/messages.ts`);
  const messages = readMessages(file);
  for (const [key, values] of Object.entries(updates)) messages[key] = values[locale];
  fs.writeFileSync(file, `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`);
}

for (const directory of ['pl', 'de', 'es']) {
  const file = path.join(root, `src/translations/${directory}/messages.ts`);
  const messages = readMessages(file);
  for (const [key, values] of Object.entries(updates)) messages[key] = values.en;
  fs.writeFileSync(file, `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`);
}

console.log(`Applied ${Object.keys(updates).length} Phase 4 public-content keys.`);
