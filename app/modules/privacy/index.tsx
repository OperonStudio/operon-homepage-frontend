import type { CompiledDoc } from "../docs/markdown";
import * as docs from "../docs/style";
import { merge, wrapStyle } from "../site/style";
import { OptOut } from "./opt-out";
import * as classes from "./style";

export const PrivacyPage = ({ page }: { page: CompiledDoc }) => (
  <article {...merge(wrapStyle, classes.pageStyle)}>
    <h1 {...docs.titleStyle}>Privacy</h1>
    <p {...docs.introStyle}>
      What Operon stores about you, for how long, and how to have it deleted.
    </p>
    <OptOut />
    <div className="doc">
      {page.blocks.map(
        (block) =>
          "html" in block && (
            <div
              key={block.html}
              // biome-ignore lint/security/noDangerouslySetInnerHtml: our own Markdown, compiled when the site is built.
              dangerouslySetInnerHTML={{ __html: block.html }}
            />
          ),
      )}
    </div>
    <footer {...docs.endStyle}>
      <span>
        Last changed <time dateTime="2026-12-27">27 December 2026</time>
      </span>
    </footer>
  </article>
);
