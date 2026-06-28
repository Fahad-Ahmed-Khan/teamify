"use client";

import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const RichTextEditor = ({ className }: { className?: string }) => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p></p>",
  });

  return (
    <div className={className}>
      <EditorContent 
        editor={editor} 
        className="[&_.tiptap]:outline-none [&_.tiptap]:p-3 [&_.tiptap]:min-h-[150px]"
      />
    </div>
  );
};

export default RichTextEditor;