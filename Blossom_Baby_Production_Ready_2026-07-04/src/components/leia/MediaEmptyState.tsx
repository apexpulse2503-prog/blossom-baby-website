import { Radio } from 'lucide-react';
import { tr } from '../../localization/runtime';

type MediaEmptyStateProps = {
  title?: string;
  description?: string;
};

export default function MediaEmptyState({
  title = tr('media.empty.title'),
  description = tr('media.empty.description'),
}: MediaEmptyStateProps) {
  return (
    <div className="card-base p-8 sm:p-10 text-center bg-gradient-to-br from-white via-primary/5 to-leia/5" data-motion-card>
      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
        <Radio size={22} />
      </div>
      <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">{title}</h3>
      <p className="text-text-secondary max-w-xl mx-auto">{description}</p>
    </div>
  );
}
