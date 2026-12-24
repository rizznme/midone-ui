// A component's API, read from its React source (the registry's own file, so it is never out of
// date): each exported component, the props its type declares with their types, whether they are
// required, the default its parameter list gives, and the doc comment above each one. When the
// props also take every attribute of an element (& ComponentProps<"button">), that is said once.
import ts from "typescript";

export type Prop = { name: string; type: string; required: boolean; default?: string; doc?: string };
export type ComponentApi = { name: string; props: Prop[]; rest?: string };

const docOf = (node: ts.Node, source: ts.SourceFile) => {
  const ranges = ts.getLeadingCommentRanges(source.text, node.getFullStart()) ?? [];
  const block = ranges.map((r) => source.text.slice(r.pos, r.end)).filter((c) => c.startsWith("/**")).pop();
  return block?.replace(/^\/\*\*|\*\/$/g, "").split("\n").map((l) => l.replace(/^\s*\*\s?/, "").trim()).join(" ").trim() || undefined;
};

/** What the usual props do, for those whose type has no comment of its own. */
const COMMON: Record<string, string> = {
  label: "Visible label; it also names the control for screen readers.",
  value: "Controlled value. Leave it out to let the component keep its own.",
  defaultValue: "Value at first, when uncontrolled.",
  onValueChange: "Called with the new value whenever it changes.",
  checked: "Controlled checked state.",
  defaultChecked: "Checked at first, when uncontrolled.",
  onCheckedChange: "Called with the new checked state.",
  open: "Controlled open state.",
  defaultOpen: "Open at first, when uncontrolled.",
  onOpenChange: "Called when it opens or closes.",
  disabled: "Can't be used, and looks it.",
  name: "Submits the value with a form under this name.",
  placeholder: "Shown while there is no value.",
  min: "Lowest value.",
  max: "Highest value.",
  step: "How much one step changes the value.",
  className: "Classes for the root element; they win over the built-in ones.",
  class: "Classes for the root element; they win over the built-in ones.",
  children: "What goes inside.",
  title: "Heading of the panel.",
  description: "A line of text under the title.",
  trigger: "Renders the element that opens it; spread the props it is given onto it.",
  items: "The entries to show.",
  options: "The options to pick from.",
  invalid: "Shows it as wrong, with the error color.",
  hint: "A line of help under the control.",
  error: "An error under the control, in place of the hint.",
  required: "Must be filled in before the form is sent.",
};

/** The element whose attributes the props take as well, from ComponentProps<"x">, HTMLAttributes and the like. */
const elementOf = (text: string) => text.match(/ComponentProps(?:WithoutRef)?<"(\w+)">/)?.[1] ?? (/HTMLAttributes<HTML(\w+?)Element>/.exec(text)?.[1]?.toLowerCase() || undefined);

export function componentApi(code: string): ComponentApi[] {
  const source = ts.createSourceFile("c.tsx", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const types = new Map<string, ts.TypeNode | ts.InterfaceDeclaration>();
  source.forEachChild((n) => {
    if (ts.isTypeAliasDeclaration(n)) types.set(n.name.text, n.type);
    if (ts.isInterfaceDeclaration(n)) types.set(n.name.text, n);
  });

  // The members of a props type, following aliases and intersections; what is left over (an
  // element's attributes) is named, not listed.
  const membersOf = (node: ts.TypeNode | ts.InterfaceDeclaration | undefined, seen = new Set<string>()): { members: ts.TypeElement[]; rest?: string } => {
    if (!node) return { members: [] };
    if (ts.isInterfaceDeclaration(node)) {
      const rest = node.heritageClauses?.map((h) => h.getText(source)).join(" ");
      return { members: [...node.members], rest: rest ? elementOf(rest) : undefined };
    }
    if (ts.isTypeLiteralNode(node)) return { members: [...node.members] };
    if (ts.isIntersectionTypeNode(node)) {
      const parts = node.types.map((t) => membersOf(t, seen));
      return { members: parts.flatMap((p) => p.members), rest: parts.map((p) => p.rest).find(Boolean) };
    }
    if (ts.isTypeReferenceNode(node)) {
      const name = node.typeName.getText(source);
      if (types.has(name) && !seen.has(name)) return membersOf(types.get(name), new Set([...seen, name]));
      return { members: [], rest: elementOf(node.getText(source)) };
    }
    if (ts.isParenthesizedTypeNode(node)) return membersOf(node.type, seen);
    return { members: [] };
  };

  // keyof typeof classes.size reads as the keys it names: "sm" | "md" | "lg".
  const objects = new Map<string, ts.ObjectLiteralExpression>();
  source.forEachChild((n) => {
    if (!ts.isVariableStatement(n)) return;
    for (const d of n.declarationList.declarations) {
      let init = d.initializer;
      while (init && (ts.isAsExpression(init) || ts.isSatisfiesExpression(init) || ts.isParenthesizedExpression(init))) init = init.expression;
      if (ts.isIdentifier(d.name) && init && ts.isObjectLiteralExpression(init)) objects.set(d.name.text, init);
    }
  });
  const keysOf = (path: string) => {
    const [root, ...rest] = path.split(".");
    let obj = objects.get(root);
    for (const key of rest) {
      const prop = obj?.properties.find((p) => p.name?.getText(source).replace(/["']/g, "") === key);
      let value = prop && ts.isPropertyAssignment(prop) ? prop.initializer : undefined;
      while (value && (ts.isAsExpression(value) || ts.isParenthesizedExpression(value))) value = value.expression;
      obj = value && ts.isObjectLiteralExpression(value) ? value : undefined;
    }
    return obj ? obj.properties.map((p) => `"${p.name?.getText(source).replace(/["']/g, "")}"`).join(" | ") : undefined;
  };
  const readable = (t: string) => t.replace(/keyof typeof ([\w.]+)/g, (whole, path) => keysOf(path) ?? whole);

  const apis: ComponentApi[] = [];
  const add = (name: string, fn: ts.SignatureDeclarationBase) => {
    if (!/^[A-Z]/.test(name)) return;
    const param = fn.parameters[0];
    if (!param?.type) return;
    const defaults = new Map<string, string>();
    if (ts.isObjectBindingPattern(param.name)) {
      for (const el of param.name.elements) if (el.initializer) defaults.set((el.propertyName ?? el.name).getText(source), el.initializer.getText(source));
    }
    const { members, rest } = membersOf(param.type);
    // A generic prop (value?: V) reads as what V may be (number | number[]), through one alias.
    const generics = new Map<string, string>();
    for (const tp of fn.typeParameters ?? []) {
      const c = tp.constraint;
      if (!c) continue;
      const alias = ts.isTypeReferenceNode(c) ? types.get(c.typeName.getText(source)) : undefined;
      generics.set(tp.name.text, alias && !ts.isInterfaceDeclaration(alias) && !ts.isTypeLiteralNode(alias) ? alias.getText(source) : c.getText(source));
    }
    const plain = (t: string) => [...generics].reduce((s, [g, to]) => s.replace(new RegExp(`\\b${g}\\b`, "g"), to), t);
    const props = members.filter(ts.isPropertySignature).map((m) => ({
      name: m.name.getText(source),
      type: readable(plain((m.type?.getText(source) ?? "unknown").replace(/\s+/g, " "))),
      required: !m.questionToken,
      default: defaults.get(m.name.getText(source)),
      doc: docOf(m, source) ?? COMMON[m.name.getText(source)],
    }));
    if (props.length || rest) apis.push({ name, props, rest });
  };
  source.forEachChild((n) => {
    const exported = ts.canHaveModifiers(n) && ts.getModifiers(n)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!exported) return;
    if (ts.isFunctionDeclaration(n) && n.name) add(n.name.text, n);
    if (ts.isVariableStatement(n)) {
      for (const d of n.declarationList.declarations) {
        const init = d.initializer;
        if (ts.isIdentifier(d.name) && init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init))) add(d.name.text, init);
      }
    }
  });
  return apis;
}
