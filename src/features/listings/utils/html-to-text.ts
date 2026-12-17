const LINE_BREAKING_TAGS = /<br\s*\/?>|<\/(?:p|div|li)>/gi;

/** Converts rich-text editor output to plain text, keeping line breaks. */
export function htmlToText(html: string): string {
  const withLineBreaks = html.replace(LINE_BREAKING_TAGS, '$&\n');
  // DOMParser decodes entities without running scripts or loading images.
  const { body } = new DOMParser().parseFromString(withLineBreaks, 'text/html');

  return (body.textContent ?? '')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
