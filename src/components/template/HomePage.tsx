import Image from "next/image";
import Link from "next/link";
import cross from "@/src/data/cross.json";
import f2l from "@/src/data/F2L.json";
import oll from "@/src/data/OLL.json";
import pll from "@/src/data/PLL.json";
import fingering from "@/src/data/fingering.json";
import movement from "@/src/data/movementData.json";
import type { AlgoGroup } from "@/src/types/algorithm";
import { formatAlgorithm } from "@/src/utils/formatAlgorithm";
import HeroCube from "../elements/HeroCube";

const count = (groups: AlgoGroup[]) => groups.reduce((sum, group) => sum + group.algos.length, 0);

const stages = [
  {
    href: "/crose",
    name: "Cross",
    description: "Place the four white edges to start the first layer.",
    total: count(cross.data),
    img: "/imgs/Cross/White right for front.png",
  },
  {
    href: "/F2L",
    name: "F2L",
    description: "Pair each corner with its edge to fill the first two layers.",
    total: count(f2l.data),
    img: "/imgs/F2l/Basic cases/Pair made.png",
  },
  {
    href: "/OLL",
    name: "OLL",
    description: "Orient the last layer so the whole top is yellow.",
    total: count(oll.data),
    img: "/imgs/OLL/Crosses/Fish with yellow/forAlgo.png",
  },
  {
    href: "/PLL",
    name: "PLL",
    description: "Move the last pieces into place and finish the cube.",
    total: count(pll.data),
    img: "/imgs/PLL/Corners only/Complete right block and back pair.png",
  },
];

const tools = [
  {
    href: "/movement",
    name: "Movement",
    description: `New to notation? Look up any of ${movement.MOVES_DATA.length} moves and watch it on the cube.`,
  },
  {
    href: "/fingering",
    name: "Fingering",
    description: `Drill ${fingering.data.length} short sequences until they feel automatic.`,
  },
  {
    href: "/scramble",
    name: "Scramble",
    description: "Get a random scramble and time your solve. Your times are saved in this browser.",
  },
];

// A last-layer case that finishes with a solved cube.
const example = pll.data.flatMap((group) => group.algos).find((algo) => algo.name === "Mode (t)") ?? pll.data[0].algos[0];

const HomePage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-20 lg:space-y-28">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Learn to solve the cube with CFOP
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Browse the algorithms for all four stages of the method. Open a case to see its shape,
            how to set it up, and the solution played on a 3D cube.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/crose" className="btn btn-primary px-6 text-base">Start with the Cross</Link>
            <Link href="/scramble" className="btn px-6 text-base">Time a solve</Link>
          </div>
        </div>

        <div className="panel rounded-2xl p-5 sm:p-6">
          <HeroCube algo={example.algo} />
          <p className="mt-5 text-center text-sm text-muted">A PLL case, one algorithm from solved</p>
          <p className="mt-1 text-center font-mono text-accent">{formatAlgorithm(example.algo.toComplete)}</p>
        </div>
      </section>

      {/* Stages */}
      <section aria-labelledby="stages-heading">
        <h2 id="stages-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Four stages, in order</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, index) => (
            <li key={stage.href}>
              <Link
                href={stage.href}
                className="panel group flex h-full flex-col p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-raised"
              >
                <Image src={stage.img} alt="" width={200} height={200} className="mx-auto h-32 w-32 object-contain" />
                <h3 className="mt-5 text-xl font-semibold transition-colors group-hover:text-accent">
                  {index + 1}. {stage.name}
                </h3>
                <p className="mb-4 mt-2 text-muted">{stage.description}</p>
                <p className="mt-auto text-sm font-medium text-accent">{stage.total} algorithms</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Practice alongside</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {tools.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="group grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-6"
              >
                <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">{tool.name}</h3>
                <p className="text-muted">{tool.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
