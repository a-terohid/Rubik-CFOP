export interface AlgoCase {
  name: string;
  img?: string;
  /** Spelling matches the keys in src/data/OLL.json. */
  imgages?: { shape: string; forAlgo: string };
  algo: { toComplete: string[]; toMake: string[] };
}

export interface AlgoGroup {
  title: string;
  algos: AlgoCase[];
}

/** A case together with the title of the section it belongs to. */
export interface SelectedAlgo extends AlgoCase {
  title: string;
}
