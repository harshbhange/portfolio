
"use client";

import { usePlateEditor, Plate } from "platejs/react";
import type { Value } from "platejs";

import { BasicNodesKit } from "@/components/editor/plugins/basic-nodes-kit";
import { EditorStatic } from "@/components/ui/editor-static";

interface BlogContentProps {
    content: Value;
}

export default function BlogContent({ content }: BlogContentProps) {
    const editor = usePlateEditor({
        plugins: BasicNodesKit,
        value: content,
    });

    return (
        <Plate editor={editor}>
            <EditorStatic
                editor={editor}
                value={content}
                className="min-h-0"
            />
        </Plate>
    );
}
