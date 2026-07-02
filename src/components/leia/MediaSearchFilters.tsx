import { Search } from 'lucide-react';
import { mediaCategories } from '../../media/categories';
import { tr } from '../../localization/runtime';

type MediaSearchFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
};

export default function MediaSearchFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
}: MediaSearchFiltersProps) {
  return (
    <div className="grid sm:grid-cols-[1fr_auto] gap-3 mb-8">
      <label className="relative">
        <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={tr('media.search.placeholder')}
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-text-primary/10 focus:outline-none focus:border-primary"
        />
      </label>
      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        aria-label={tr('media.search.category')}
        className="px-4 py-3 rounded-xl bg-white border border-text-primary/10 focus:outline-none focus:border-primary"
      >
        <option value="">{tr('media.search.allCategories')}</option>
        {mediaCategories.map(({ id, label }) => (
          <option key={id} value={id}>{label}</option>
        ))}
      </select>
    </div>
  );
}
