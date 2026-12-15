import { cp, glob, readFile } from "node:fs/promises";
import { join } from "node:path";
import { close, createIndex } from "pagefind";

// Read the same HTML that Astro wrote through Node, including on Windows.
const { index, errors } = await createIndex({ includeCharacters: "+" });
if (!index) throw new Error(errors.join("\n"));

try {
  let count = 0;
  for await (const file of glob("posts/**/*.html", { cwd: "dist" })) {
    const content = await readFile(join("dist", file), "utf8");
    if (!content.includes("data-pagefind-body")) continue;

    const result = await index.addHTMLFile({
      sourcePath: file.replaceAll("\\", "/"),
      content,
    });
    if (result.errors.length) throw new Error(result.errors.join("\n"));
    count++;
  }

  const result = await index.writeFiles({ outputPath: "dist/pagefind" });
  if (result.errors.length) throw new Error(result.errors.join("\n"));
  await cp("dist/pagefind", "public/pagefind", { recursive: true });
  process.stdout.write(`Pagefind indexed ${count} posts.\n`);
} finally {
  await close();
}
