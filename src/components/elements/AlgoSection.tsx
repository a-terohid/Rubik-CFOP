import { MdArrowDropDown } from 'react-icons/md';
import type { AlgoGroup, SelectedAlgo } from '@/src/types/algorithm';
import AlgoCard from './AlgoCard';

interface Props {
  group: AlgoGroup;
  item: number;
  defaultOpen?: boolean;
  onSelect: (algo: SelectedAlgo) => void;
}

const AlgoSection = ({ group, item, defaultOpen, onSelect }: Props) => {
  return (
    <details open={defaultOpen} className="group rounded-2xl border border-line bg-surface shadow-card">
      <summary className="flex cursor-pointer select-none list-none items-center justify-between gap-3 rounded-2xl px-4 py-4 transition-colors hover:bg-inset/60 sm:px-6">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-accent">{String(item + 1).padStart(2, "0")}</span>
          <h2 className="text-lg font-semibold lg:text-xl">{group.title}</h2>
          <span className="text-sm text-muted">({group.algos.length})</span>
        </div>

        <MdArrowDropDown aria-hidden className="shrink-0 text-2xl text-muted transition-transform duration-300 group-open:rotate-180" />
      </summary>

      <div className="grid grid-cols-1 gap-4 px-4 pb-6 pt-2 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {group.algos.map((formula, index) => (
          <AlgoCard
            key={index}
            formula={formula}
            onSelect={() => onSelect({ ...formula, title: group.title })}
          />
        ))}
      </div>
    </details>
  );
};

export default AlgoSection;
