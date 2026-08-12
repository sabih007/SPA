import { useRef, useState } from "react";
import { Loader2, Plus, Trash2, Upload, X, GripVertical } from "lucide-react";
import { uploadSiteImage } from "@/lib/cms-upload";
import { toast } from "sonner";

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
      {children}
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
    </label>
  );
}

export function TextInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      type="text"
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-ink shadow-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
    />
  );
}

export function NumberInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <input
      type="number"
      value={Number.isFinite(value) ? value : 0}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-ink shadow-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
    />
  );
}

export function TextArea({ value, onChange, rows = 3, placeholder }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  return (
    <textarea
      rows={rows}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full resize-y rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-ink shadow-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
    />
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
        checked ? "border-teal bg-teal/10 text-teal" : "border-border text-muted-foreground hover:bg-slate-50"
      }`}
    >
      <span className={`inline-block h-4 w-7 rounded-full transition-colors ${checked ? "bg-teal" : "bg-slate-300"}`}>
        <span className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-3" : ""}`} />
      </span>
      {label}
    </button>
  );
}

export function ImageUpload({ value, onChange, label = "Image", hint }: { value?: string; onChange: (url: string | undefined) => void; label?: string; hint?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handle = async (f: File) => {
    if (f.size > 5 * 1024 * 1024) return toast.error("Max 5MB");
    setBusy(true);
    try {
      const url = await uploadSiteImage(f);
      onChange(url);
      toast.success("Uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
        {value && (
          <button type="button" onClick={() => onChange(undefined)} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700">
            <X className="h-3 w-3" /> Remove
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handle(e.target.files[0])}
      />
      {value ? (
        <div className="overflow-hidden rounded-xl border border-border">
          <img src={value} alt="" className="max-h-56 w-full object-cover" />
          <div className="flex items-center justify-between border-t bg-slate-50 px-3 py-2 text-xs text-muted-foreground">
            <span className="truncate">Custom image uploaded</span>
            <button type="button" onClick={() => inputRef.current?.click()} className="text-teal hover:underline">Replace</button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-slate-50 px-6 py-10 text-sm text-muted-foreground transition-colors hover:border-teal hover:bg-teal/5"
        >
          {busy ? <Loader2 className="h-6 w-6 animate-spin text-teal" /> : <Upload className="h-6 w-6 text-teal" />}
          <span className="font-medium text-ink">{busy ? "Uploading…" : "Upload image"}</span>
          <span className="text-xs">PNG, JPG, WEBP, SVG · max 5MB</span>
        </button>
      )}
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}

export function Repeatable<T>({
  items,
  onChange,
  label,
  add,
  render,
  addLabel = "Add item",
}: {
  items: T[];
  onChange: (items: T[]) => void;
  label: string;
  add: () => T;
  addLabel?: string;
  render: (item: T, update: (patch: Partial<T> | T) => void, index: number) => React.ReactNode;
}) {
  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = items.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const update = (i: number, patch: Partial<T> | T) => {
    const next = items.slice();
    const current = next[i];
    next[i] = typeof patch === "object" && patch !== null && !Array.isArray(patch) ? { ...(current as object), ...(patch as object) } as T : (patch as T);
    onChange(next);
  };

  return (
    <div>


      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
        <button
          type="button"
          onClick={() => onChange([...items, add()])}
          className="flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-teal hover:text-teal"
        >
          <Plus className="h-3 w-3" /> {addLabel}
        </button>
      </div>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="group relative rounded-xl border border-border bg-white p-4 pl-10">
            <div className="absolute left-2 top-3 flex flex-col text-muted-foreground">
              <button type="button" onClick={() => move(i, -1)} className="p-0.5 hover:text-teal" title="Move up">
                <GripVertical className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute right-3 top-3 rounded-md p-1.5 text-red-500 opacity-0 transition-opacity hover:bg-red-50 group-hover:opacity-100"
              title="Remove"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            {render(item, (patch) => update(i, patch), i)}
          </div>
        ))}
        {items.length === 0 && (
          <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No items yet. Click "{addLabel}" to add one.
          </div>
        )}
      </div>
    </div>
  );
}

export function StringList({ items, onChange, label, placeholder, addLabel = "Add" }: { items: string[]; onChange: (v: string[]) => void; label: string; placeholder?: string; addLabel?: string }) {
  return (
    <Repeatable
      items={items}
      onChange={onChange}
      label={label}
      addLabel={addLabel}
      add={() => ""}
      render={(item, update) => (
        <input
          type="text"
          value={item as string}
          placeholder={placeholder}
          onChange={(e) => update(e.target.value as unknown as string)}
          className="w-full rounded-lg border border-border bg-white px-4 py-2 text-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
        />
      )}
    />
  );
}

export function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-border bg-white px-4 py-2 text-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
