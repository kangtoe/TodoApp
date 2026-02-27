export interface FilterState {
  tag: string | null;
  overdue: boolean;
}

interface FilterBarProps {
  allTags: string[];
  filter: FilterState;
  onChange: (filter: FilterState) => void;
}

const chipBase =
  'px-3 py-1 rounded-2xl text-xs font-medium bg-bg-column text-text-secondary border border-transparent transition-all whitespace-nowrap hover:border-border hover:text-text-primary';
const chipActive =
  'bg-primary text-white border-primary hover:bg-primary-hover hover:border-primary-hover hover:text-white';
const chipOverdue =
  'bg-danger-light text-danger';
const chipOverdueActive =
  'bg-danger text-white border-danger hover:bg-danger hover:border-danger hover:text-white';

export function FilterBar({ allTags, filter, onChange }: FilterBarProps) {
  const handleTagClick = (tag: string | null) => {
    onChange({ ...filter, tag: filter.tag === tag ? null : tag });
  };

  const handleOverdueClick = () => {
    onChange({ ...filter, overdue: !filter.overdue });
  };

  return (
    <div className="flex items-center gap-2.5 px-6 py-3 bg-bg-header border-b border-border overflow-x-auto flex-wrap">
      <span className="text-[0.78rem] font-semibold text-text-secondary whitespace-nowrap">
        Filter:
      </span>

      <button
        className={`${chipBase} ${filter.overdue ? chipOverdueActive : chipOverdue}`}
        onClick={handleOverdueClick}
      >
        Overdue
      </button>

      {allTags.length > 0 && <div className="w-px h-5 bg-border" />}

      {allTags.map(tag => (
        <button
          key={tag}
          className={`${chipBase} ${filter.tag === tag ? chipActive : ''}`}
          onClick={() => handleTagClick(tag)}
        >
          {tag}
        </button>
      ))}

      {(filter.tag || filter.overdue) && (
        <>
          <div className="w-px h-5 bg-border" />
          <button
            className={chipBase}
            onClick={() => onChange({ tag: null, overdue: false })}
          >
            Clear
          </button>
        </>
      )}
    </div>
  );
}
