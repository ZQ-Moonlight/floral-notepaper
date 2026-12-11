export function unorderedList(value: string, start: number, end: number) {
  const first = value.slice(0, start).lastIndexOf("\n") + 1;
  const last = end > start && value[end - 1] === "\n" ? end - 1 : end;
  const lines = value.slice(first, last).split("\n");
  const marked = lines.map((line) => "- " + line).join("\n");
  return {
    value: value.slice(0, first) + marked + value.slice(last),
    start: start + 2,
    end: end + lines.length * 2,
  };
}
