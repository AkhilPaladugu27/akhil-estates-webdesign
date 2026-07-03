import { MapPin } from "lucide-react";

export function PropertyLocationMap({ address }: { address: string }) {
  return (
    <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-border bg-[radial-gradient(circle_at_30%_30%,rgba(30,94,255,0.1),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(122,92,62,0.1),transparent_45%)] bg-brand-gray dark:bg-muted">
      <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-single" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-single)" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="relative flex size-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-blue opacity-60" />
          <span className="relative inline-flex size-4 rounded-full bg-brand-blue" />
        </span>
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl bg-card/95 px-4 py-3 text-sm shadow backdrop-blur">
        <MapPin className="size-4 shrink-0 text-primary" />
        <span className="truncate text-muted-foreground">{address}</span>
      </div>
    </div>
  );
}
