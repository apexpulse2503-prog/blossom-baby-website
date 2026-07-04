import fs from 'node:fs';
import path from 'node:path';

const file = path.join(process.cwd(), 'src/translations/en/messages.ts');
const source = fs.readFileSync(file, 'utf8');
const jsonText = source.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
if (!jsonText) throw new Error('Could not parse English catalog');
const messages = JSON.parse(jsonText);

const seo = {
  'seo.breadcrumbs.home': 'Home',
  'seo.routes.home.title': "Blossom Baby — Your Family's Journey, Guided by Intelligence",
  'seo.routes.home.description': 'One family ecosystem for pregnancy, baby development, mother wellbeing, family growth, community, and healthcare guidance with Leia.',
  'seo.routes.home.keywords': 'family ecosystem, pregnancy support, baby development, parent wellbeing, Leia AI, family healthcare',
  'seo.routes.healthcare.title': 'Healthcare Network for Families and Providers | Blossom Baby',
  'seo.routes.healthcare.description': 'Explore the Blossom Baby healthcare network architecture for families, clinics, hospitals, specialists, and provider partnerships.',
  'seo.routes.healthcare.keywords': 'family healthcare network, maternity clinics, pediatric providers, healthcare partnerships, Blossom Baby',
  'seo.routes.community.title': 'Family Community and Parent Support | Blossom Baby',
  'seo.routes.community.description': 'Discover a family community architecture for parent groups, trusted knowledge, shared experiences, and supportive connections.',
  'seo.routes.community.keywords': 'parent community, family support, parent groups, pregnancy community, baby community',
  'seo.routes.advertisers.title': 'Family Audience Advertising and Brand Partnerships | Blossom Baby',
  'seo.routes.advertisers.description': 'Explore transparent contextual advertising, family-audience programs, partner content, campaign formats, and media-kit pathways.',
  'seo.routes.advertisers.keywords': 'family advertising, parent audience, contextual campaigns, brand partnerships, media kit',
  'seo.routes.investors.title': 'Investor Relations and Family Technology Vision | Blossom Baby',
  'seo.routes.investors.description': 'Learn about the Blossom Baby family-technology vision, market architecture, growth framework, and investor-relations pathway.',
  'seo.routes.investors.keywords': 'family technology investment, digital health investors, family ecosystem, investor relations',
  'seo.routes.knowledge.title': 'Pregnancy, Baby and Family Knowledge Center | Blossom Baby',
  'seo.routes.knowledge.description': 'A multilingual knowledge foundation for pregnancy, baby development, mother wellbeing, family growth, and Leia-supported guidance.',
  'seo.routes.knowledge.keywords': 'pregnancy knowledge, baby development, mother wellbeing, parenting guides, family articles',
  'seo.routes.contact.title': 'Contact Blossom Baby | Support and Partnerships',
  'seo.routes.contact.description': 'Contact Blossom Baby for general support, privacy, healthcare partnerships, advertising, investors, press, and media inquiries.',
  'seo.routes.contact.keywords': 'contact Blossom Baby, family support, healthcare partnership, advertising contact, investor relations',
  'seo.routes.blog.title': 'Blossom Baby Blog | Family and Parenting Insights',
  'seo.routes.blog.description': 'The future home of Blossom Baby articles, family insights, pregnancy guidance, baby development, and parent wellbeing resources.',
  'seo.routes.blog.keywords': 'family blog, pregnancy articles, baby development articles, parenting insights',
  'seo.routes.press.title': 'Blossom Baby Press and Media',
  'seo.routes.press.description': 'Press and media information for Blossom Baby, Leia, the family ecosystem, healthcare partnerships, and company updates.',
  'seo.routes.press.keywords': 'Blossom Baby press, media inquiries, company news, Leia AI',
  'seo.routes.careers.title': 'Careers at Blossom Baby',
  'seo.routes.careers.description': 'Future career opportunities supporting the Blossom Baby family ecosystem, Leia, healthcare, community, and global growth.',
  'seo.routes.careers.keywords': 'Blossom Baby careers, family technology jobs, health technology careers',
  'seo.routes.privacy.keywords': 'Blossom Baby privacy, family data protection, user rights, child data privacy',
  'seo.routes.terms.keywords': 'Blossom Baby terms, service terms, acceptable use, platform conditions',
  'seo.routes.cookies.keywords': 'Blossom Baby cookies, cookie consent, analytics cookies, advertising cookies',
  'seo.routes.gdpr.keywords': 'Blossom Baby GDPR, data subject rights, GDPR compliance, data protection',
  'seo.routes.healthcare-disclaimer.keywords': 'healthcare disclaimer, Leia is not a doctor, medical information disclaimer',
  'seo.routes.advertising-policy.keywords': 'advertising policy, sponsored content, healthcare advertising, brand standards',
  'seo.routes.notFound.title': 'Page Not Found | Blossom Baby',
  'seo.routes.notFound.description': 'The requested Blossom Baby page could not be found.',
  'seo.article.minutes': 'min read',
  'seo.article.related': 'Related Articles',
};

Object.assign(messages, seo);
fs.writeFileSync(
  file,
  `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`,
);
console.log(`Added ${Object.keys(seo).length} TASK_06 SEO translation keys`);
