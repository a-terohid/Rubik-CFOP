import Image from 'next/image';
import { HiArrowNarrowRight } from 'react-icons/hi';
import type { AlgoCase } from '@/src/types/algorithm';
import { formatAlgorithm } from '@/src/utils/formatAlgorithm';

const AlgoCard = ({ formula, onSelect }: { formula: AlgoCase; onSelect: () => void }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-haspopup="dialog"
      className="flex flex-col rounded-xl border border-line bg-canvas p-4 text-center transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-raised active:translate-y-0"
    >
      <span className="w-full text-sm font-semibold">{formula.name}</span>

      {/* Image: the name above already describes it */}
      <span className="my-4 flex min-h-28 w-full items-center justify-center gap-3">
        {formula.imgages ? (
          <>
            <Image className="min-w-0 flex-1" src={formula.imgages.shape} alt="" width={200} height={200} />
            <HiArrowNarrowRight aria-hidden className="shrink-0 text-muted" />
            <Image className="min-w-0 flex-1" src={formula.imgages.forAlgo} alt="" width={200} height={200} />
          </>
        ) : formula.img ? (
          <Image className="h-28 w-28 object-contain" src={formula.img} alt="" width={200} height={200} />
        ) : (
          <span className="text-sm text-muted">Open to see it on the cube</span>
        )}
      </span>

      {/* Algorithms */}
      <span className="mt-auto block w-full space-y-2 font-mono">
        <span className="block rounded-lg bg-inset px-2 py-1.5 text-sm text-accent">
          <span className="sr-only">Solve: </span>
          {formatAlgorithm(formula.algo.toComplete)}
        </span>
        <span className="block text-xs text-muted">
          <span className="sr-only">Setup: </span>
          {formatAlgorithm(formula.algo.toMake)}
        </span>
      </span>
    </button>
  );
};

export default AlgoCard;
