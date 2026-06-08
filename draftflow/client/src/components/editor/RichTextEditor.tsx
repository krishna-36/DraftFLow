import { useState } from "react";
import CharacterCount from "@tiptap/extension-character-count";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import TextAlign from "@tiptap/extension-text-align";
import Typography from "@tiptap/extension-typography";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { EditorStatusBar } from "@/components/editor/EditorStatusBar";
import { EditorToolbar } from "@/components/editor/EditorToolbar";

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ content, onChange }: RichTextEditorProps) {
  const [stats, setStats] = useState({
    characters: 0,
    readingTime: 1,
    words: 0,
  });

  const updateStats = (currentEditor: NonNullable<ReturnType<typeof useEditor>>) => {
    const words = currentEditor.storage.characterCount.words() as number;
    const characters = currentEditor.storage.characterCount.characters() as number;

    setStats({
      characters,
      readingTime: Math.ceil(words / 225),
      words,
    });
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      CharacterCount,
      Highlight,
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          class: "draftflow-image",
        },
      }),
      Link.configure({
        autolink: true,
        defaultProtocol: "https",
        protocols: ["data", "mailto", "ftp"],
        isAllowedUri: (url, { defaultValidate }) =>
          url.startsWith("data:") || defaultValidate(url),
        openOnClick: false,
      }),
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === "heading") {
            return "Give this section a clear heading";
          }

          return "Write, paste, or use the toolbar to shape the document...";
        },
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Typography,
      Underline,
    ],
    content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "tiptap min-h-[calc(100vh-220px)] w-full px-5 py-10 text-[1.05rem] leading-8 text-foreground sm:px-8 lg:px-12",
      },
    },
    onCreate: ({ editor: currentEditor }) => {
      updateStats(currentEditor);
    },
    onUpdate: ({ editor: currentEditor }) => {
      updateStats(currentEditor);
      onChange(currentEditor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div>
      <EditorToolbar editor={editor} />
      <div className="mx-auto max-w-4xl">
        <EditorContent editor={editor} />
      </div>
      <EditorStatusBar {...stats} />
    </div>
  );
}
