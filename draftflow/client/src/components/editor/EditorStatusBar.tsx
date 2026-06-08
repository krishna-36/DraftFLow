interface EditorStatusBarProps {
  characters: number;
  readingTime: number;
  words: number;
}

export function EditorStatusBar({ characters, readingTime, words }: EditorStatusBarProps) {
  return (
    <footer className="sticky bottom-0 z-10 border-t border-border bg-background/88 px-5 py-2 text-xs text-muted-foreground backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <span>{words.toLocaleString()} words</span>
        <span>{characters.toLocaleString()} characters</span>
        <span>{Math.max(readingTime, 1)} min read</span>
      </div>
    </footer>
  );
}
