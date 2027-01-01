import { Brand } from "../ui/Design";
export default function GlobalFooter() {
  return (
    <footer className="border-t bg-card p-5 flex flex-wrap gap-4 items-center justify-between text-xs text-muted-foreground">
      <Brand />
      <span>Built by Vineet Kumar</span>
      <div className="flex gap-4">
        <a href="mailto:vineet765245@gmail.com">Contact support</a>
        <a
          href="https://github.com/Vineet890/syncloop"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
