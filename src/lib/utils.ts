export function readingTime(text: string) {
  return `${Math.ceil(text.split(/\s+/).length / 200)} min read`;
}
