// A feature banner for developers (FeatureFrame): a code window with line numbers, a terminal and
// a panel of what an AI agent reads, each with a title bar and a tag, and a row of the tech it is
// built with at the foot.
//
//   <DevPanels title="Built the way you would build it" label="For developers"
//     code={{ file: "src/lib/cart/actions.ts", tag: "Server Action", source: "'use server'\n..." }}
//     terminal={{ title: "Terminal", tag: "pnpm", lines: ["$ pnpm use-demo furniture", "ok  Type-check"] }}
//     agent={{ title: "Ready for your AI agent", tag: "open format", rows: [["AGENTS.md", "project rules"]], chips: ["Claude Code", "Cursor"] }}
//     tech={[{ icon: <img src="/next.svg" alt="" />, label: "Next.js 16" }]} />
import type { ReactNode } from "react";
import { FeatureFrame, INK, MONO, SANS, chip, type FeatureFrameProps } from "./FeatureFrame";

export type DevPanelsProps = Omit<FeatureFrameProps, "children" | "footer"> & {
  /** The code window: its file name, a tag, and the code (colored by a small highlighter). */
  code: { file: string; tag?: string; source: string };
  /** The terminal: lines starting "$ " are commands, "ok " lines are checks. */
  terminal: { title?: string; tag?: string; lines: string[] };
  /** The panel under the terminal: two-column rows, then a few chips. */
  agent: { title: string; tag?: string; rows: [string, string][]; caption?: string; chips?: string[] };
  /** The row at the foot: an icon on a round white tile and a name. */
  tech?: { icon: ReactNode; label: string }[];
};

const C = { keyword: "#86a8ff", string: "#e9c46a", comment: "#6b7180", fn: "#e6d07a", type: "#7fc8f8", plain: "#e3e5ea", num: "#f0a27a" };
const KEYWORDS = new Set(["import", "export", "from", "type", "const", "let", "function", "return", "async", "await", "true", "false", "null", "interface", "default", "new", "if", "else"]);

/** Colors one line of TypeScript or JavaScript well enough for a picture. */
function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\/\/.*$|\/\*.*?\*\/|\/\*\*.*$|^\s*\*.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`)|\b(\d+)\b|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const [text, comment, str, num, fn, word] = m;
    const color = comment ? C.comment : str ? C.string : num ? C.num : fn ? (KEYWORDS.has(fn) ? C.keyword : C.fn) : word && KEYWORDS.has(word) ? C.keyword : word && /^[A-Z]/.test(word) ? C.type : C.plain;
    out.push(<span key={m.index} style={{ color }}>{text}</span>);
    last = m.index + text.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

function Window({ title, tag, left, top, width, height, children }: { title: string; tag?: string; left: number; top: number; width: number; height: number; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", left, top, width, height, borderRadius: 30, background: INK.panel, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 70, padding: "0 18px 0 28px", flex: "none", background: "rgb(255 255 255 / 0.03)" }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ width: 13, height: 13, flex: "none", borderRadius: 999, background: "#3a3d46" }} />
        ))}
        <span style={{ marginLeft: 14, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", fontFamily: MONO, fontSize: 23, color: "#c4c7cf", whiteSpace: "nowrap" }}>{title}</span>
        {tag && <span style={chip({ marginLeft: "auto", flex: "none", padding: "7px 18px", fontSize: 21, color: "#d8dbe2" })}>{tag}</span>}
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: "hidden", padding: "22px 30px", fontFamily: MONO, fontSize: 22, lineHeight: 1.55 }}>{children}</div>
    </div>
  );
}

export function DevPanels({ code, terminal, agent, tech = [], ...frame }: DevPanelsProps) {
  const lines = code.source.split("\n");
  return (
    <FeatureFrame {...frame}>
      <Window title={code.file} tag={code.tag} left={70} top={420} width={880} height={620}>
        {lines.map((line, i) => (
          <div key={i} style={{ display: "flex", whiteSpace: "pre" }}>
            <span style={{ width: 40, flex: "none", color: "#4b505c", textAlign: "right", marginRight: 24 }}>{i + 1}</span>
            <span style={{ color: C.plain }}>{highlight(line)}</span>
          </div>
        ))}
      </Window>

      <Window title={terminal.title ?? "Terminal"} tag={terminal.tag} left={980} top={420} width={550} height={260}>
        {terminal.lines.map((line, i) => (
          <div key={i} style={{ whiteSpace: "pre", color: C.plain, minHeight: "1.6em" }}>
            {line.startsWith("$ ") ? (
              <>
                <span style={{ color: INK.faint }}>$ </span>
                {line.slice(2)}
              </>
            ) : line.startsWith("ok ") ? (
              <>
                <span style={{ color: "#9be28a" }}>ok</span>
                {line.slice(2)}
              </>
            ) : (
              line
            )}
          </div>
        ))}
      </Window>

      <Window title={agent.title} tag={agent.tag} left={980} top={700} width={550} height={340}>
        {agent.rows.map(([a, b]) => (
          <div key={a} style={{ display: "flex", justifyContent: "space-between", gap: 20, color: C.plain }}>
            <span>{a}</span>
            <span style={{ color: INK.faint }}>{b}</span>
          </div>
        ))}
        {agent.caption && <div style={{ marginTop: 14, fontFamily: SANS, color: INK.soft, fontSize: 22 }}>{agent.caption}</div>}
        {agent.chips && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
            {agent.chips.map((c) => (
              <span key={c} style={chip({ padding: "6px 16px", fontSize: 20, color: "#d8dbe2", fontFamily: SANS })}>{c}</span>
            ))}
          </div>
        )}
      </Window>

      {tech.length > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 52, display: "flex", justifyContent: "center", gap: 16 }}>
          {tech.map((t) => (
            <span key={t.label} style={{ ...chip({ padding: "10px 30px 10px 10px", fontSize: 30, color: INK.ink }), fontFamily: "inherit" }}>
              <span style={{ display: "grid", placeItems: "center", width: 56, height: 56, borderRadius: 999, background: "#fff" }}>{t.icon}</span>
              {t.label}
            </span>
          ))}
        </div>
      )}
    </FeatureFrame>
  );
}
