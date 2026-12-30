"use client";

import type { Value } from "platejs";
import { Plate, usePlateEditor } from "platejs/react";

import { BasicNodesKit } from "@/components/editor/plugins/basic-nodes-kit";
import { Editor, EditorContainer } from "@/components/ui/editor";

type PlateEditorProps = {
  initialValue?: Value;
  onChange?: (value: Value) => void;
};

export function PlateEditor({ initialValue, onChange }: PlateEditorProps) {
  const editor = usePlateEditor({
    plugins: BasicNodesKit,
    value: initialValue ?? [
      {
        type: "p",
        children: [{ text: "" }],
      },
    ],
  });

  return (
    <Plate editor={editor} onChange={({ value }) => onChange?.(value)}>
      <EditorContainer>
        <Editor variant="demo" placeholder="Start writing your blog..." />
      </EditorContainer>
    </Plate>
  );
}
