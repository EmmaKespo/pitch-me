import MarkdownIt from "markdown-it";

const md = new MarkdownIt({
  html: true,       // Enable HTML tags in source
  linkify: true,    // Autoconvert URL-like text into links
  breaks: true,     // Convert '\n' in paragraphs into line breaks
});

// Your compiler function
export function compileMarkdown(content: string): string {
  if (!content) return "";
  return md.render(content);
}
