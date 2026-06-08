function htmlToPlainText(html: string) {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  return (parsed.body.textContent ?? "").replace(/\n{3,}/g, "\n\n").trim();
}

function download(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

function getSafeFilename(title: string, extension: string) {
  const safeTitle = title
    .trim()
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

  return `${safeTitle || "draftflow-document"}.${extension}`;
}

export function exportDocumentAsHtml(title: string, content: string) {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
  </head>
  <body>
    <article>
      <h1>${title}</h1>
      ${content}
    </article>
  </body>
</html>`;

  download(getSafeFilename(title, "html"), html, "text/html;charset=utf-8");
}

export function exportDocumentAsText(title: string, content: string) {
  download(
    getSafeFilename(title, "txt"),
    `${title}\n\n${htmlToPlainText(content)}`,
    "text/plain;charset=utf-8",
  );
}

export function getPlainText(content: string) {
  return htmlToPlainText(content);
}
