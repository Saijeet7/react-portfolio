/*
 * Smaller copies of the pictures in src/assets/images, made by `npm run images`:
 * thumbs/<name>-<width>.webp are cropped to 16:10 from the top, wide/<name>-<width>.webp keep their shape.
 */
const files = import.meta.glob<string>("../assets/{thumbs,wide}/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

/** The srcset of a picture's copies, from its file name in src/assets/images. */
export const srcSet = (kind: "thumbs" | "wide", name: string) =>
  Object.entries(files)
    .flatMap(([path, url]) => {
      const match = path.match(/\/(thumbs|wide)\/(.+)-(\d+)\.webp$/);
      return match && match[1] === kind && match[2] === name
        ? [{ url, width: Number(match[3]) }]
        : [];
    })
    .sort((a, b) => a.width - b.width)
    .map(({ url, width }) => `${url} ${width}w`)
    .join(", ");
