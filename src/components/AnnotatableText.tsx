import { useEffect, useMemo, useRef, useState } from "react";
import {
  addAnnotation,
  listAnnotations,
  removeAnnotation,
  updateAnnotationNote,
  type Annotation,
} from "@/lib/annotationStore";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Highlighter, PencilLine, Underline as UnderlineIcon, Trash2 } from "lucide-react";

const COLORS = [
  "rgba(250, 204, 21, 0.35)", // amber
  "rgba(34, 197, 94, 0.28)",  // green
  "rgba(59, 130, 246, 0.28)", // blue
  "rgba(168, 85, 247, 0.28)", // purple
  "rgba(244, 63, 94, 0.28)",  // rose
  "rgba(148, 163, 184, 0.25)", // slate
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function getOffsets(container: HTMLElement, range: Range): { start: number; end: number } | null {
  // ensure selection is inside container
  if (!container.contains(range.startContainer) || !container.contains(range.endContainer)) return null;

  const pre = range.cloneRange();
  pre.selectNodeContents(container);
  pre.setEnd(range.startContainer, range.startOffset);
  const start = pre.toString().length;
  const selected = range.toString();
  const end = start + selected.length;
  if (!selected || start === end) return null;
  const total = container.textContent?.length ?? 0;
  return { start: clamp(start, 0, total), end: clamp(end, 0, total) };
}

function renderAnnotated(text: string, anns: Annotation[], onClickAnn: (ann: Annotation) => void) {
  if (!anns.length) return [text];
  const safe = anns
    .filter((a) => a.start < a.end)
    .slice()
    .sort((a, b) => a.start - b.start);

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const ann of safe) {
    if (ann.start > cursor) nodes.push(text.slice(cursor, ann.start));
    const chunk = text.slice(ann.start, ann.end);
    const style: React.CSSProperties =
      ann.type === "highlight"
        ? { background: ann.color, borderRadius: 4, padding: "0 2px" }
        : { textDecoration: "underline", textDecorationThickness: "2px", textDecorationColor: ann.color };
    nodes.push(
      <span
        key={ann.id}
        style={style}
        className="cursor-pointer"
        title={ann.note ? ann.note : ""}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClickAnn(ann);
        }}
      >
        {chunk}
      </span>
    );
    cursor = ann.end;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export function AnnotatableText(props: {
  storageKey: string;
  text: string;
  className?: string;
}) {
  const { storageKey, text, className } = props;
  const ref = useRef<HTMLDivElement | null>(null);
  const [anns, setAnns] = useState<Annotation[]>([]);
  const [selection, setSelection] = useState<{ start: number; end: number; rect: DOMRect } | null>(null);
  const [activeColor, setActiveColor] = useState(COLORS[0]);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteValue, setNoteValue] = useState("");
  const [editingAnn, setEditingAnn] = useState<Annotation | null>(null);

  useEffect(() => {
    setAnns(listAnnotations(storageKey));
  }, [storageKey]);

  const rendered = useMemo(() => {
    return renderAnnotated(text, anns, (ann) => {
      setEditingAnn(ann);
      setNoteValue(ann.note || "");
      setNoteOpen(true);
    });
  }, [text, anns]);

  useEffect(() => {
    const onDocMouseDown = (e: MouseEvent) => {
      // close toolbar when clicking outside
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setSelection(null);
      }
    };
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  function refresh() {
    setAnns(listAnnotations(storageKey));
  }

  function captureSelection() {
    const container = ref.current;
    if (!container) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (sel.isCollapsed) {
      setSelection(null);
      return;
    }
    const offsets = getOffsets(container, range);
    if (!offsets) {
      setSelection(null);
      return;
    }
    const rect = range.getBoundingClientRect();
    setSelection({ ...offsets, rect });
  }

  function apply(type: "highlight" | "underline") {
    if (!selection) return;
    addAnnotation(storageKey, {
      type,
      color: activeColor,
      start: selection.start,
      end: selection.end,
    });
    window.getSelection()?.removeAllRanges();
    setSelection(null);
    refresh();
  }

  function openNoteForSelection() {
    if (!selection) return;
    setEditingAnn(null);
    setNoteValue("");
    setNoteOpen(true);
  }

  function saveNote() {
    if (editingAnn) {
      updateAnnotationNote(storageKey, editingAnn.id, noteValue.trim());
      refresh();
      setNoteOpen(false);
      setEditingAnn(null);
      return;
    }
    if (!selection) {
      setNoteOpen(false);
      return;
    }
    addAnnotation(storageKey, {
      type: "highlight",
      color: activeColor,
      start: selection.start,
      end: selection.end,
      note: noteValue.trim(),
    });
    window.getSelection()?.removeAllRanges();
    setSelection(null);
    refresh();
    setNoteOpen(false);
  }

  function deleteEditing() {
    if (!editingAnn) return;
    removeAnnotation(storageKey, editingAnn.id);
    refresh();
    setNoteOpen(false);
    setEditingAnn(null);
  }

  const toolbarStyle: React.CSSProperties | undefined = selection
    ? {
        position: "fixed",
        top: selection.rect.top - 52,
        left: selection.rect.left + selection.rect.width / 2,
        transform: "translateX(-50%)",
        zIndex: 60,
      }
    : undefined;

  return (
    <>
      <div
        ref={ref}
        className={className}
        onMouseUp={captureSelection}
        onKeyUp={captureSelection}
      >
        {rendered}
      </div>

      {selection && (
        <div style={toolbarStyle} className="bg-popover border border-border rounded-lg shadow-lg px-2 py-1 flex items-center gap-1">
          <Popover>
            <PopoverTrigger asChild>
              <button
                className="h-8 w-8 rounded-md hover:bg-muted flex items-center justify-center"
                title="Cor"
              >
                <span className="h-4 w-4 rounded" style={{ background: activeColor }} />
              </button>
            </PopoverTrigger>
            <PopoverContent align="center" className="w-auto p-2">
              <div className="flex items-center gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    className={`h-6 w-6 rounded border ${activeColor === c ? "border-primary" : "border-border"}`}
                    style={{ background: c }}
                    onClick={() => setActiveColor(c)}
                    aria-label="cor"
                  />
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <button
            className="h-8 w-8 rounded-md hover:bg-muted flex items-center justify-center"
            title="Marca-texto"
            onClick={() => apply("highlight")}
          >
            <Highlighter className="h-4 w-4" />
          </button>
          <button
            className="h-8 w-8 rounded-md hover:bg-muted flex items-center justify-center"
            title="Sublinhar"
            onClick={() => apply("underline")}
          >
            <UnderlineIcon className="h-4 w-4" />
          </button>
          <button
            className="h-8 w-8 rounded-md hover:bg-muted flex items-center justify-center"
            title="Nota"
            onClick={openNoteForSelection}
          >
            <PencilLine className="h-4 w-4" />
          </button>
        </div>
      )}

      <Dialog open={noteOpen} onOpenChange={(v) => {
        setNoteOpen(v);
        if (!v) setEditingAnn(null);
      }}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingAnn ? "Nota" : "Adicionar nota"}</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Escreva sua nota..."
            className="min-h-[160px]"
            value={noteValue}
            onChange={(e) => setNoteValue(e.target.value)}
          />
          <DialogFooter className="flex items-center justify-between">
            <div>
              {editingAnn && (
                <Button variant="destructive" onClick={deleteEditing} className="gap-2">
                  <Trash2 className="h-4 w-4" />
                  Remover marcação
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setNoteOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={saveNote}>Salvar</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
