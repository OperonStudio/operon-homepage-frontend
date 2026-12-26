import { Breadcrumb, CopyBlock } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { merge, wrapStyle } from "../site/style";
import { CopyMarkdown } from "./copy-markdown";
import { DOCS, type DocEntry, docPath } from "./list";
import type { CompiledDoc } from "./markdown";
import * as classes from "./style";

const day = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

interface DocPageProps {
  doc: DocEntry;
  page: CompiledDoc;
}

export const DocPage = ({ doc, page }: DocPageProps) => {
  const isIndex = doc.slug === "index";
  // By slug: in the browser `doc` is a copy of the entry, sent by the server.
  const place = DOCS.findIndex(({ slug }) => slug === doc.slug);
  const next = isIndex ? undefined : DOCS[place + 1];
  const markdown = `${docPath(doc.slug)}.md`;

  return (
    <div {...merge(wrapStyle, classes.layoutStyle)}>
      <article {...classes.articleStyle}>
        {!isIndex && (
          <Breadcrumb
            items={[{ label: "Docs", href: "/docs" }, { label: doc.title }]}
          />
        )}
        <h1 {...classes.titleStyle}>{doc.title}</h1>
        <p {...classes.introStyle}>{doc.description}</p>
        <div {...classes.toolsStyle}>
          <CopyMarkdown path={markdown} />
          <a href={markdown} {...classes.quietLinkStyle}>
            View as Markdown
          </a>
        </div>

        <div className="doc">
          {page.blocks.map((block, i) =>
            "code" in block ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: a page's blocks never move.
              <div key={i} className="doc-code">
                <CopyBlock value={block.code} label={block.label} />
              </div>
            ) : (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: a page's blocks never move.
                key={i}
                // biome-ignore lint/security/noDangerouslySetInnerHtml: our own Markdown, compiled when the site is built.
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            ),
          )}
        </div>

        <footer {...classes.endStyle}>
          <span>
            Updated{" "}
            <time dateTime={doc.updated}>
              {day.format(new Date(doc.updated))}
            </time>
          </span>
          {next && (
            <Link to={docPath(next.slug)} {...classes.nextStyle}>
              Next: {next.title}
            </Link>
          )}
        </footer>
      </article>

      <nav aria-label="Docs" {...classes.navStyle}>
        <ul {...classes.listStyle}>
          {DOCS.map(({ slug, title }) => (
            <li key={slug}>
              <Link
                to={docPath(slug)}
                activeOptions={{ exact: true }}
                {...classes.navLinkStyle}
              >
                {slug === "index" ? "Overview" : title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {page.headings.length > 2 && (
        <nav aria-labelledby="on-this-page" {...classes.contentsStyle}>
          <div id="on-this-page" {...classes.contentsTitleStyle}>
            On this page
          </div>
          <ul {...classes.listStyle}>
            {page.headings.map(({ id, text }) => (
              <li key={id}>
                <a href={`#${id}`} {...classes.contentsLinkStyle}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
};
