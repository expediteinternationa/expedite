"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";

// The chat panel (and its question-and-answer data) loads only when a visitor opens the chat.
const ChatPanel = dynamic(() => import("@/components/ChatPanel"), { ssr: false });

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const fabRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    window.setTimeout(() => fabRef.current?.focus(), 0);
  }

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        className="chat-fab"
        hidden={open}
        aria-haspopup="dialog"
        aria-label="Open chat with Expedite Assistant"
        onClick={() => setOpen(true)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />
        </svg>
        Chat
      </button>
      {open && <ChatPanel onClose={close} />}
    </>
  );
}
