// Original, unmodified workflow archives. Pair these files with the pinned
// CLIENT_REVISION and RUN_ID in site.ts. Verify every digest before publishing.
export const downloads = [
  {
    platform: "windows",
    label: "Windows",
    arch: "x64",
    path: "/downloads/rldcoin-windows-x64-e9510af1.zip",
    bytes: 1978324,
    sha256: "d16984addac8556b51cb54b1e287fef36a9686248fa1f772b157b46acbcc5646",
    artifact: 18264322727,
  },
  {
    platform: "macos",
    label: "macOS",
    arch: "Intel x64",
    path: "/downloads/rldcoin-macos-x64-e9510af1.zip",
    bytes: 2464270,
    sha256: "ed41803cd0e285c27f15c5cf2ea2387ffe9ad58903472a12681590617160e3fd",
    artifact: 18263704188,
  },
  {
    platform: "linux",
    label: "Linux",
    arch: "x64",
    path: "/downloads/rldcoin-linux-x64-e9510af1.zip",
    bytes: 2512912,
    sha256: "2e168b6c60cab67a689aa8b4a2ac8356f5f87a6374ec0e3410f31838f60e919f",
    artifact: 18265252120,
  },
] as const;
