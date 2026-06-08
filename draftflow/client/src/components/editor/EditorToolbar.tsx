import { useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code2,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  Link2,
  ListChecks,
  Italic,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LinkDialog } from "@/components/editor/LinkDialog";
import { cn } from "@/lib/utils";

interface EditorToolbarProps {
  editor: Editor;
}

interface ToolbarButton {
  active: boolean;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
}

export function EditorToolbar({ editor }: EditorToolbarProps) {
  const [linkOpen, setLinkOpen] = useState(false);

  const buttons: ToolbarButton[] = [
    {
      active: false,
      icon: Undo2,
      label: "Undo",
      onClick: () => editor.chain().focus().undo().run(),
    },
    {
      active: false,
      icon: Redo2,
      label: "Redo",
      onClick: () => editor.chain().focus().redo().run(),
    },
    {
      active: editor.isActive("bold"),
      icon: Bold,
      label: "Bold",
      onClick: () => editor.chain().focus().toggleBold().run(),
    },
    {
      active: editor.isActive("italic"),
      icon: Italic,
      label: "Italic",
      onClick: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      active: editor.isActive("underline"),
      icon: Underline,
      label: "Underline",
      onClick: () => editor.chain().focus().toggleUnderline().run(),
    },
    {
      active: editor.isActive("strike"),
      icon: Strikethrough,
      label: "Strikethrough",
      onClick: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      active: editor.isActive("highlight"),
      icon: Highlighter,
      label: "Highlight",
      onClick: () => editor.chain().focus().toggleHighlight().run(),
    },
    {
      active: editor.isActive("link"),
      icon: Link2,
      label: "Link",
      onClick: () => setLinkOpen(true),
    },
    {
      active: editor.isActive("paragraph"),
      icon: Pilcrow,
      label: "Paragraph",
      onClick: () => editor.chain().focus().setParagraph().run(),
    },
    {
      active: editor.isActive("heading", { level: 1 }),
      icon: Heading1,
      label: "Heading 1",
      onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
    },
    {
      active: editor.isActive("heading", { level: 2 }),
      icon: Heading2,
      label: "Heading 2",
      onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      active: editor.isActive("heading", { level: 3 }),
      icon: Heading3,
      label: "Heading 3",
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      active: editor.isActive("bulletList"),
      icon: List,
      label: "Bullet list",
      onClick: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      active: editor.isActive("orderedList"),
      icon: ListOrdered,
      label: "Numbered list",
      onClick: () => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      active: editor.isActive("taskList"),
      icon: ListChecks,
      label: "Task list",
      onClick: () => editor.chain().focus().toggleTaskList().run(),
    },
    {
      active: editor.isActive("blockquote"),
      icon: Quote,
      label: "Blockquote",
      onClick: () => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      active: editor.isActive("codeBlock"),
      icon: Code2,
      label: "Code block",
      onClick: () => editor.chain().focus().toggleCodeBlock().run(),
    },
    {
      active: editor.isActive({ textAlign: "left" }),
      icon: AlignLeft,
      label: "Align left",
      onClick: () => editor.chain().focus().setTextAlign("left").run(),
    },
    {
      active: editor.isActive({ textAlign: "center" }),
      icon: AlignCenter,
      label: "Align center",
      onClick: () => editor.chain().focus().setTextAlign("center").run(),
    },
    {
      active: editor.isActive({ textAlign: "right" }),
      icon: AlignRight,
      label: "Align right",
      onClick: () => editor.chain().focus().setTextAlign("right").run(),
    },
    {
      active: false,
      icon: Minus,
      label: "Horizontal rule",
      onClick: () => editor.chain().focus().setHorizontalRule().run(),
    },
    {
      active: false,
      icon: RemoveFormatting,
      label: "Clear formatting",
      onClick: () => editor.chain().focus().unsetAllMarks().clearNodes().run(),
    },
  ];

  return (
    <>
      <div className="sticky top-14 z-20 border-b border-border bg-background/88 px-3 py-2 backdrop-blur-xl lg:top-0">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto rounded-md border border-border bg-card p-1 shadow-sm">
          {buttons.map((button, index) => {
            const Icon = button.icon;
            const showSeparator = [2, 8, 12, 15, 18].includes(index);

            return (
              <div className="flex items-center gap-1" key={button.label}>
                {showSeparator && <Separator className="mx-1 h-6" orientation="vertical" />}
                <Button
                  aria-label={button.label}
                  className={cn(button.active && "bg-secondary text-foreground")}
                  onClick={button.onClick}
                  size="icon-sm"
                  title={button.label}
                  type="button"
                  variant="ghost"
                >
                  <Icon />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
      <LinkDialog editor={editor} onOpenChange={setLinkOpen} open={linkOpen} />
    </>
  );
}
