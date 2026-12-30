import release from "./release.json";

const platforms = [
  { platform: "windows", label: "Windows", arch: "x64" },
  { platform: "macos", label: "macOS", arch: "Intel x64" },
  { platform: "linux", label: "Linux", arch: "x64" },
] as const;

export const downloads = platforms.map((item) => ({
  ...item,
  ...release.files[item.platform],
  path: `/downloads/rldcoin-${item.platform}-x64-${release.commit.slice(0, 8)}.zip`,
}));
