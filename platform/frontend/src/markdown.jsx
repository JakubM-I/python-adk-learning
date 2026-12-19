import React, { Fragment, useEffect, useMemo, useState } from "react";

// ---------------------------------------------------------------------------
// Inline Markdown
// ---------------------------------------------------------------------------

export function renderInlineMarkdown(text) {
  const parts = text.split(/(`[^`]+`|\*\*.+?\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g);

  return parts.map((part, index) => {
    if (index % 2 === 0) {
      return part;
    }

    if (part.startsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }

    if (part.startsWith("**")) {
      return <strong key={index}>{renderInlineMarkdown(part.slice(2, -2))}</strong>;
    }

    const [, label, url] = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    return (
      <a href={url} key={index} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  });
}

export function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function stripInlineMarkdown(text) {
  return text.replace(/`([^`]+)`/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");
}

// ---------------------------------------------------------------------------
// Block parser
// ---------------------------------------------------------------------------

const MINI_CHECK_PATTERN = /^Mini-check\s*[—–-]\s*/;
const JS_NOTE_PATTERN = /^W (JS|JavaScript)\b/;
const HTML_COMMENT_PATTERN = /^<!--\s*(.*?)\s*-->$/;
const MINI_CHECK_ID_PATTERN = /^minicheck:\s*([a-z0-9][a-z0-9-]*)$/i;

function parseTable(lines) {
  if (lines.length < 2 || !lines.every((line) => /^\|.*\|$/.test(line.trim()))) {
    return null;
  }

  const [headers, separator, ...rows] = lines.map((line) =>
    line.trim().slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll("\\|", "|")),
  );

  const hasValidSeparator = separator.every((cell) => /^:?-{3,}:?$/.test(cell));
  const hasMatchingColumns = [separator, ...rows].every((row) => row.length === headers.length);

  if (!hasValidSeparator || !hasMatchingColumns) {
    return null;
  }

  return { type: "table", headers, rows };
}

function classifyParagraph(lines, miniCheckId) {
  const table = parseTable(lines);

  if (table) {
    return table;
  }

  const first = lines[0] ?? "";

  if (MINI_CHECK_PATTERN.test(first)) {
    const text = [first.replace(MINI_CHECK_PATTERN, ""), ...lines.slice(1)].join(" ");
    // Stały identyfikator z komentarza `<!-- minicheck: id -->`; bez niego klucz powstaje z treści pytania.
    return {
      type: "minicheck",
      text,
      id: miniCheckId ?? `minicheck-${slugify(text).slice(0, 60)}`,
      hasStableId: Boolean(miniCheckId),
    };
  }

  if (JS_NOTE_PATTERN.test(first)) {
    return { type: "jsnote", lines };
  }

  return { type: "paragraph", lines };
}

export function parseMarkdown(markdown) {
  const blocks = [];
  const lines = markdown.split("\n");
  const usedIds = new Map();
  let paragraph = [];
  let list = null;
  let quote = [];
  let codeLines = [];
  let codeLanguage = "";
  let isInCode = false;
  let pendingMiniCheckId = null;

  function uniqueId(base) {
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  function flushParagraph() {
    if (paragraph.length > 0) {
      blocks.push(classifyParagraph(paragraph, pendingMiniCheckId));
      paragraph = [];
      pendingMiniCheckId = null;
    }
  }

  function flushList() {
    if (list) {
      blocks.push(list);
      list = null;
    }
  }

  function flushQuote() {
    if (quote.length > 0) {
      blocks.push({ type: "quote", lines: quote });
      quote = [];
    }
  }

  function flushAll() {
    flushParagraph();
    flushList();
    flushQuote();
  }

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (isInCode) {
        blocks.push({ type: "code", code: codeLines.join("\n"), language: codeLanguage });
        codeLines = [];
        codeLanguage = "";
        isInCode = false;
      } else {
        flushAll();
        codeLanguage = line.slice(3).trim().toLowerCase();
        isInCode = true;
      }
      continue;
    }

    if (isInCode) {
      codeLines.push(line);
      continue;
    }

    if (line.trim() === "") {
      flushAll();
      continue;
    }

    // Komentarze HTML nie są wyświetlane; `<!-- minicheck: id -->` nadaje id następnemu mini-checkowi.
    const commentMatch = line.trim().match(HTML_COMMENT_PATTERN);

    if (commentMatch) {
      flushAll();
      pendingMiniCheckId = commentMatch[1].match(MINI_CHECK_ID_PATTERN)?.[1].toLowerCase() ?? null;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);

    if (headingMatch) {
      flushAll();
      pendingMiniCheckId = null;
      const text = headingMatch[2].trim();
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        text,
        id: uniqueId(slugify(stripInlineMarkdown(text)) || "sekcja"),
      });
      continue;
    }

    const quoteMatch = line.match(/^>\s?(.*)$/);

    if (quoteMatch) {
      flushParagraph();
      flushList();
      quote.push(quoteMatch[1]);
      continue;
    }

    const bulletMatch = line.match(/^(\s*)[-*]\s+(.*)$/);
    const orderedMatch = line.match(/^(\s*)\d+[.)]\s+(.*)$/);

    if (bulletMatch || orderedMatch) {
      const match = bulletMatch ?? orderedMatch;
      const ordered = Boolean(orderedMatch) && !bulletMatch;
      const indent = match[1].length;
      flushParagraph();
      flushQuote();

      if (indent >= 2 && list?.items.length) {
        const parent = list.items[list.items.length - 1];
        parent.children ??= { type: "list", ordered, items: [] };
        parent.children.items.push({ text: match[2] });
        continue;
      }

      if (list && list.ordered !== ordered) {
        flushList();
      }

      list ??= { type: "list", ordered, items: [] };
      list.items.push({ text: match[2] });
      continue;
    }

    // Kontynuacja elementu listy (wcięta linia bez znacznika).
    if (list && /^\s{2,}\S/.test(line)) {
      const last = list.items[list.items.length - 1];
      last.text = `${last.text} ${line.trim()}`;
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(line);
  }

  if (isInCode) {
    blocks.push({ type: "code", code: codeLines.join("\n"), language: codeLanguage });
  }

  flushAll();

  return blocks;
}

export function extractToc(blocks) {
  return blocks
    .filter((block) => block.type === "heading" && (block.level === 2 || block.level === 3))
    .map((block) => ({ id: block.id, level: block.level, text: stripInlineMarkdown(block.text) }));
}

// ---------------------------------------------------------------------------
// Syntax highlighting (lekki tokenizer bez zależności)
// ---------------------------------------------------------------------------

const PY_KEYWORDS = new Set(
  "False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda match case nonlocal not or pass raise return try while with yield".split(
    " ",
  ),
);
const PY_BUILTINS = new Set(
  "print len range str int float bool list dict set tuple type isinstance sorted sum any all zip enumerate repr min max open map filter iter next abs round super object Exception ValueError TypeError KeyError IndexError".split(
    " ",
  ),
);
const JS_KEYWORDS = new Set(
  "const let var function return if else for of in while new class extends import export from async await true false null undefined this typeof try catch throw".split(
    " ",
  ),
);

const TOKEN_PATTERNS = {
  python: /(#.*$)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rbfu]{0,2}"(?:\\.|[^"\\])*"|[rbfu]{0,2}'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|(@[\w.]+)|(\b[A-Za-z_]\w*\b)/gm,
  javascript: /(\/\/.*$)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([^\s\S])|(\b[A-Za-z_$][\w$]*\b)/gm,
  bash: /(#.*$)|("(?:\\.|[^"\\])*"|'[^']*')|(\b\d+\b)|([^\s\S])|(\b[A-Za-z_][\w-]*\b)/gm,
};

function highlightCode(code, language) {
  const lang = language === "js" ? "javascript" : language === "sh" || language === "shell" ? "bash" : language;
  const pattern = TOKEN_PATTERNS[lang];

  if (!pattern) {
    return [code];
  }

  const keywords = lang === "python" ? PY_KEYWORDS : lang === "javascript" ? JS_KEYWORDS : new Set();
  const builtins = lang === "python" ? PY_BUILTINS : new Set();
  const nodes = [];
  let lastIndex = 0;
  let key = 0;

  pattern.lastIndex = 0;

  for (const match of code.matchAll(pattern)) {
    const [token, comment, string, number, decorator, word] = match;

    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }

    let className = "";

    if (comment) className = "tok-comment";
    else if (string) className = "tok-string";
    else if (number) className = "tok-number";
    else if (decorator) className = "tok-decorator";
    else if (word && keywords.has(word)) className = "tok-keyword";
    else if (word && builtins.has(word)) className = "tok-builtin";
    else if (word && code[match.index + token.length] === "(") className = "tok-function";

    nodes.push(className ? <span className={className} key={key++}>{token}</span> : token);
    lastIndex = match.index + token.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}

function splitHighlightedLines(nodes) {
  const lines = [[]];

  nodes.forEach((node, index) => {
    if (typeof node === "string") {
      node.split("\n").forEach((chunk, chunkIndex) => {
        if (chunkIndex > 0) lines.push([]);
        if (chunk) lines[lines.length - 1].push(chunk);
      });
      return;
    }

    const text = node.props.children;

    if (typeof text === "string" && text.includes("\n")) {
      text.split("\n").forEach((chunk, chunkIndex) => {
        if (chunkIndex > 0) lines.push([]);
        if (chunk) {
          lines[lines.length - 1].push(
            <span className={node.props.className} key={`${index}-${chunkIndex}`}>{chunk}</span>,
          );
        }
      });
      return;
    }

    lines[lines.length - 1].push(node);
  });

  return lines;
}

const LANGUAGE_LABELS = {
  python: "python",
  py: "python",
  javascript: "javascript",
  js: "javascript",
  bash: "terminal",
  sh: "terminal",
  shell: "terminal",
  json: "json",
  text: "tekst",
  markdown: "markdown",
};

export function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);
  const lang = language === "py" ? "python" : language;
  const lines = useMemo(() => splitHighlightedLines(highlightCode(code, lang)), [code, lang]);
  const label = LANGUAGE_LABELS[language] ?? (language || "kod");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure className="code-block">
      <figcaption className="code-block-bar">
        <span className={`code-lang code-lang-${lang || "plain"}`}>{label}</span>
        <button className="ghost-button small" onClick={copy} type="button">
          {copied ? "Skopiowano ✓" : "Kopiuj"}
        </button>
      </figcaption>
      <pre>
        <code>
          {lines.map((line, index) => (
            <span className="code-line" key={index}>
              <span className="code-line-number" aria-hidden="true">{index + 1}</span>
              <span className="code-line-content">{line.length ? line : " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

// ---------------------------------------------------------------------------
// Reader
// ---------------------------------------------------------------------------

export function MarkdownReader({ markdown, blocks: providedBlocks, miniCheck, className = "" }) {
  const blocks = useMemo(() => providedBlocks ?? parseMarkdown(markdown ?? ""), [providedBlocks, markdown]);

  return (
    <div className={`markdown ${className}`}>
      {blocks.map((block, index) => (
        <MarkdownBlock block={block} key={`${block.type}-${index}`} miniCheck={miniCheck} />
      ))}
    </div>
  );
}

function MarkdownList({ list }) {
  const Tag = list.ordered ? "ol" : "ul";

  return (
    <Tag>
      {list.items.map((item, index) => (
        <li key={index}>
          {renderInlineMarkdown(item.text)}
          {item.children ? <MarkdownList list={item.children} /> : null}
        </li>
      ))}
    </Tag>
  );
}

function renderLines(lines) {
  return lines.map((line, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      {renderInlineMarkdown(line)}
    </Fragment>
  ));
}

function MarkdownBlock({ block, miniCheck }) {
  if (block.type === "heading") {
    const HeadingTag = `h${Math.min(block.level, 6)}`;
    return <HeadingTag id={block.id}>{renderInlineMarkdown(block.text)}</HeadingTag>;
  }

  if (block.type === "code") {
    return <CodeBlock code={block.code} language={block.language} />;
  }

  if (block.type === "list") {
    return <MarkdownList list={block} />;
  }

  if (block.type === "quote") {
    return <blockquote>{renderLines(block.lines)}</blockquote>;
  }

  if (block.type === "minicheck") {
    return <MiniCheck block={block} miniCheck={miniCheck} />;
  }

  if (block.type === "jsnote") {
    return (
      <aside className="callout callout-js">
        <span className="callout-badge">JS</span>
        <p>{renderLines(block.lines)}</p>
      </aside>
    );
  }

  if (block.type === "table") {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              {block.headers.map((header, index) => (
                <th scope="col" key={index}>{renderInlineMarkdown(header)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{renderInlineMarkdown(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return <p>{renderLines(block.lines)}</p>;
}

function MiniCheck({ block, miniCheck }) {
  const entry = miniCheck?.entries?.[block.id] ?? null;
  const savedAnswer = entry?.answer ?? "";
  const [isOpen, setIsOpen] = useState(Boolean(savedAnswer));
  const [draft, setDraft] = useState(savedAnswer);
  const canSave = Boolean(miniCheck?.onSave);
  const questionChanged = Boolean(savedAnswer && entry?.question && entry.question !== block.text);

  // Postęp może wczytać się po wyrenderowaniu materiału — wtedy uzupełniamy pole.
  useEffect(() => {
    setDraft(savedAnswer);
    if (savedAnswer) {
      setIsOpen(true);
    }
  }, [savedAnswer]);

  function save(answer) {
    miniCheck.onSave(block.id, answer, block.text);
  }

  return (
    <aside className="callout callout-check">
      <span className="callout-icon" aria-hidden="true">?</span>
      <div className="callout-body">
        <p className="callout-label">Mini-check</p>
        <p>{renderInlineMarkdown(capitalize(block.text))}</p>
        {canSave && isOpen ? (
          <div className="mini-check-answer">
            {questionChanged ? (
              <div className="mini-check-changed" role="status">
                <p>
                  <strong>Pytanie zmieniło się od Twojej odpowiedzi.</strong> Sprawdź, czy odpowiedź nadal pasuje.
                </p>
                <details>
                  <summary>Poprzednie brzmienie</summary>
                  <p>{renderInlineMarkdown(capitalize(entry.question))}</p>
                </details>
                <button className="link-button" onClick={() => save(draft)} type="button">
                  Odpowiedź nadal aktualna
                </button>
              </div>
            ) : null}
            <textarea
              aria-label="Twoje przewidywanie"
              onBlur={() => draft !== savedAnswer && save(draft)}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Zapisz przewidywanie, zanim uruchomisz kod…"
              rows={3}
              spellCheck="false"
              value={draft}
            />
            <div className="mini-check-meta">
              <span>{savedAnswer ? "Zapisano lokalnie" : "Zapis nastąpi po opuszczeniu pola"}</span>
              <button className="link-button" onClick={() => setIsOpen(false)} type="button">
                Zwiń
              </button>
            </div>
          </div>
        ) : null}
        {canSave && !isOpen ? (
          <button className="soft-button" onClick={() => setIsOpen(true)} type="button">
            {savedAnswer ? "Pokaż moje przewidywanie" : "Zapisz przewidywanie"}
            {questionChanged ? <span className="mini-check-flag">pytanie zmienione</span> : null}
          </button>
        ) : null}
      </div>
    </aside>
  );
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
