// 1 January 2027 rerun after the batch reply timeout fix. Each row uses the
// sum of three runs of tools/relay_benchmark.py on the same signed history.
// Keep these results independent of the paper and downloadable client pins.
export const BASELINE = "39b6e03d39a2ece694f7f6a5edf48ebe907346df";
export const BASELINE_BUILD = "5c688a960bfebba5835bcd9a2c99f4acf3913d12";
export const RELAY_BUILD = "7d88901dcca10cd6d8f6610aeb75eb4d86d895e8";

function measurement(old: number, current: number) {
  return {
    old,
    current,
    difference: (Math.abs(1 - current / old) * 100).toFixed(2) + "%",
  };
}

export const traffic = [
  {
    nodes: 4,
    single: measurement(101_077_589, 26_746_468),
    batch: measurement(101_077_589, 21_243_889),
    cold: measurement(10_281_430, 8_176_534),
  },
  {
    nodes: 2,
    single: measurement(31_705_200, 13_506_805),
    batch: measurement(31_705_200, 8_342_529),
    cold: measurement(3_479_903, 2_512_662),
  },
] as const;

// Allocated disk bytes after compaction without pruning.
export const archive = {
  repeated: measurement(17_305_600, 9_113_600),
  short: measurement(1_331_200, 1_458_176),
};

export function megabytes(bytes: number) {
  return (bytes / 1_000_000).toFixed(2);
}
