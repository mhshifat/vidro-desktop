import { Button } from '@/components/ui/button';

export type CaptureSourceItem = {
  id: string;
  name: string;
  thumbnailDataUrl: string;
};

type Props = {
  requestId: string;
  sources: CaptureSourceItem[];
  onClose: () => void;
};

export function CaptureSourcePicker({ requestId, sources, onClose }: Props) {
  const submit = async (sourceId: string | null) => {
    try {
      await window.electronAPI?.invoke('desktop-capture-submit', requestId, sourceId);
    } finally {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="capture-picker-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl border bg-background shadow-xl">
        <div className="border-b px-4 py-3">
          <h2 id="capture-picker-title" className="text-sm font-semibold">
            Choose what to capture
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Entire displays, application windows, or (in some browsers) a tab — pick a thumbnail below.
          </p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {sources.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => void submit(s.id)}
                className="flex flex-col gap-1 rounded-lg border bg-card p-2 text-left text-xs transition hover:bg-accent"
              >
                <img
                  src={s.thumbnailDataUrl}
                  alt=""
                  className="aspect-video w-full rounded bg-muted object-cover"
                />
                <span className="line-clamp-2 font-medium">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t p-3">
          <Button type="button" variant="outline" size="sm" onClick={() => void submit(null)}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
