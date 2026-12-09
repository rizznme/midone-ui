import { createRoot } from "react-dom/client";
import { Button } from "../../registry/react/button";
import { Input, Textarea } from "../../registry/react/input";
import { Switch } from "../../registry/react/switch";
import { Checkbox } from "../../registry/react/checkbox";
import { RadioGroup } from "../../registry/react/radio-group";
import { Tabs } from "../../registry/react/tabs";
import { Dialog } from "../../registry/react/dialog";
import { Menu } from "../../registry/react/menu";
import { Select } from "../../registry/react/select";
import { BUTTON_LOOKS, BUTTON_SIZES, BUTTON_VARIANTS, INPUT_SIZES, PLANS, SIZES_T, TABS, MENU, label } from "../components";

const demos: Record<string, () => JSX.Element> = {
  button: () => (
    <div className="flex flex-col gap-3">
      {BUTTON_LOOKS.map((look) => (
        <div key={look} className="flex flex-wrap gap-2">
          {BUTTON_VARIANTS.map((v) => <Button key={v} look={look} variant={v}>{label(v)}</Button>)}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        {BUTTON_SIZES.map((s) => <Button key={s} size={s}>Size {s}</Button>)}
      </div>
    </div>
  ),
  input: () => (
    <div className="flex flex-col gap-3 max-w-md">
      {INPUT_SIZES.map((s) => <Input key={s} size={s} placeholder={`Size ${s}`} />)}
      <Input placeholder="Invalid" aria-invalid="true" />
      <Input placeholder="Disabled" disabled />
      <Textarea size="sm" placeholder="Notes, small" />
      <Textarea placeholder="Notes" />
    </div>
  ),
  switch: () => (
    <div className="flex flex-col gap-3">
      <Switch label="Autopilot" />
      <Switch label="Shields" defaultChecked />
      <Switch label="Small" size="sm" />
      <Switch label="Locked" disabled />
    </div>
  ),
  checkbox: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Checkbox label="Accept the terms" />
        <Checkbox label="Remember me" defaultChecked />
        <Checkbox label="Select all" defaultChecked="indeterminate" />
        <Checkbox label="Locked" disabled />
      </div>
      <RadioGroup label="Plan" items={PLANS} defaultValue="monthly" name="plan" />
      <RadioGroup label="Size" items={SIZES_T} orientation="horizontal" name="size" />
    </div>
  ),
  tabs: () => <Tabs items={TABS.map((t) => ({ ...t, content: <p className="p-2">{t.text}</p> }))} />,
  dialog: () => (
    <div>
      <Dialog title="Delete this file?" description="It goes for good, with its history." trigger={(props) => <Button {...props} variant="danger">Delete file</Button>}>
        {(close) => (
          <div className="flex justify-end gap-2">
            <Button look="outline" variant="ghost" onClick={close}>Cancel</Button>
            <Button variant="danger" onClick={close}>Delete</Button>
          </div>
        )}
      </Dialog>
    </div>
  ),
  menu: () => (
    <div>
      <Menu items={MENU} trigger={(props) => <Button {...props} look="outline" variant="ghost">Actions</Button>} />
    </div>
  ),
  select: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Select label="Plan" placeholder="Pick a plan" items={PLANS} name="plan" />
      <Select label="Size" items={SIZES_T} defaultValue="m" size="lg" />
    </div>
  ),
};

export function mountReact() {
  for (const [name, Demo] of Object.entries(demos)) createRoot(document.getElementById(`${name}-react`)!).render(<Demo />);
}
