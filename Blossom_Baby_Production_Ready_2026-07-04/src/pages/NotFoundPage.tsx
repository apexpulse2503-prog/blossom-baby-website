import { tr } from '../localization/runtime';
import { SearchX } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
export default function NotFoundPage() {
    return (<section className="min-h-[75vh] pt-40 pb-24 px-4 flex items-center bg-bg">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <SearchX size={30}/>
        </div>
        <div className="section-tag mx-auto mb-6">404</div>
        <h1 className="font-serif text-5xl sm:text-6xl font-bold text-text-primary mb-5">{tr("content.page.not.found.e637d9faea")}</h1>
        <p className="text-text-secondary text-lg mb-8">{tr("content.the.requested.blossom.baby.destination.doe.42058baba5")}</p>
        <LocalizedLink to="/" className="btn-primary">{tr("content.return.home.27fae25416")}</LocalizedLink>
      </div>
    </section>);
}
