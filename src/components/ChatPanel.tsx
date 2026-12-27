"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { botName, entryById, greeting, startReplies, type Cta } from "@/content/chatbot";
import { mailtoLink, whatsappLink } from "@/content/site";
import { findAnswer } from "@/lib/chat-engine";
import { scrollToContact, useEnquiry } from "@/lib/enquiry-context";

type Msg = { id: number; from: "bot" | "me"; text: string; ctas?: Cta[]; replies?: string[] };

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { setPrefill } = useEnquiry();
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, from: "bot", text: greeting, replies: startReplies },
  ]);
  const [text, setText] = useState("");
  const nextId = useRef(2);
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs]);

  function push(...items: Omit<Msg, "id">[]) {
    setMsgs((m) => [...m, ...items.map((i) => ({ ...i, id: nextId.current++ }))]);
  }

  function ask(question: string) {
    const q = question.trim().slice(0, 300);
    if (!q) return;
    const r = findAnswer(q);
    push(
      { from: "me", text: q },
      { from: "bot", text: r.answer, ctas: r.ctas, replies: r.replies },
    );
  }

  function pick(entryId: string) {
    const entry = entryById(entryId);
    if (!entry) return;
    push(
      { from: "me", text: entry.label ?? entry.id },
      { from: "bot", text: entry.answer, ctas: entry.ctas, replies: entry.replies },
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(text);
    setText("");
  }

  function runForm(cta: Extract<Cta, { kind: "form" }>) {
    setPrefill({ service: cta.service, message: cta.message });
    onClose();
    window.setTimeout(scrollToContact, 50);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") {
      onClose();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>("button, a[href], input");
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const lastBotId = [...msgs].reverse().find((m) => m.from === "bot")?.id;

  return (
    <div
      ref={panelRef}
      className="chat-panel"
      role="dialog"
      aria-modal="true"
      aria-label={`Chat with ${botName}`}
      onKeyDown={onKeyDown}
    >
      <div className="chat-head">
        <div>
          <b>{botName}</b>
          <span>Automated assistant, not a person</span>
        </div>
        <button type="button" className="chat-close" aria-label="Close chat" onClick={onClose}>
          ×
        </button>
      </div>
      <div
        className="chat-log"
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {msgs.map((m) => (
          <div key={m.id} style={{ display: "contents" }}>
            <div className={`msg ${m.from}`}>{m.text}</div>
            {m.from === "bot" && m.id === lastBotId && (m.ctas?.length || m.replies?.length) ? (
              <div className="msg-extra">
                {m.ctas?.map((c) =>
                  c.kind === "form" ? (
                    <button
                      key={c.label}
                      type="button"
                      className="chip-btn cta"
                      onClick={() => runForm(c)}
                    >
                      {c.label}
                    </button>
                  ) : (
                    <a
                      key={c.label}
                      className="chip-btn cta"
                      href={c.kind === "whatsapp" ? whatsappLink() : mailtoLink()}
                      target={c.kind === "whatsapp" ? "_blank" : undefined}
                      rel={c.kind === "whatsapp" ? "noopener noreferrer" : undefined}
                    >
                      {c.label}
                    </a>
                  ),
                )}
                {m.replies?.map((id) => {
                  const e = entryById(id);
                  return e ? (
                    <button key={id} type="button" className="chip-btn" onClick={() => pick(id)}>
                      {e.label ?? id}
                    </button>
                  ) : null;
                })}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <form className="chat-form" onSubmit={onSubmit}>
        <label htmlFor="chat-input" className="sr-only">
          Type your question
        </label>
        <input
          id="chat-input"
          ref={inputRef}
          value={text}
          maxLength={300}
          autoComplete="off"
          placeholder="Type your question"
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
      <p className="chat-note">
        Answers come from this website. Your messages stay in your browser.
      </p>
    </div>
  );
}
