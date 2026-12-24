import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import { Copy, Info, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
  MessageAction,
  MessageActions,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { ASSISTANT_MAX_MESSAGE, ASSISTANT_SUGGESTIONS, ASSISTANT_WELCOME, getAssistantSuggestions } from "@/lib/assistant";
import logo from "@/assets/logo-blondel-jardin-detoure.png.asset.json";

const welcome = (): UIMessage[] => [
  { id: "welcome", role: "assistant", parts: [{ type: "text", text: ASSISTANT_WELCOME }] },
];
const transport = new DefaultChatTransport({ api: "/api/public/assistant" });

export default function AssistantPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [input, setInput] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const sending = useRef(false);
  const { messages, sendMessage, status, error, clearError, setMessages, stop } = useChat({
    id: "blondel-garden-session",
    messages: welcome(),
    transport,
    onFinish: () => {
      sending.current = false;
    },
    onError: () => {
      sending.current = false;
    },
  });
  const busy = status === "submitted" || status === "streaming";
  const suggestions = messages.length === 1 ? ASSISTANT_SUGGESTIONS : getAssistantSuggestions(messages);
  useEffect(() => {
    if (open) textarea.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!busy) sending.current = false;
  }, [busy]);

  function send(text: string) {
    const question = text.trim();
    if (!question || question.length > ASSISTANT_MAX_MESSAGE || busy || sending.current) return;
    sending.current = true;
    clearError();
    setInput("");
    void sendMessage({ text: question });
    textarea.current?.focus({ preventScroll: true });
  }

  return (
    <section
      hidden={!open}
      className="assistant-panel bg-background text-foreground"
    >
      <header className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-3 md:px-8">
        <img
          src={logo.url}
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 object-contain"
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-base">Blondel Jardin</h2>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-moss" aria-hidden />
            Votre conseiller jardinage
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          title="Nouvelle conversation"
          aria-label="Nouvelle conversation"
          disabled={busy}
          onClick={() => {
            setMessages(welcome());
            clearError();
            setInput("");
            textarea.current?.focus({ preventScroll: true });
          }}
        >
          <RotateCcw />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          title="Fermer"
          aria-label="Fermer l’assistant"
          onClick={onClose}
        >
          <X />
        </Button>
      </header>
      <Conversation className="min-h-0" aria-label="Discussion jardinage">
        <ConversationContent className="mx-auto w-full max-w-4xl gap-5 p-4 md:p-8">
          {messages.map((message) => (
            <Message key={message.id} from={message.role} className="max-w-full">
              <MessageContent
                className={
                  message.role === "user"
                    ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                    : "bg-transparent leading-relaxed"
                }
              >
                {message.parts.map((part, index) =>
                  part.type === "text" ? (
                    message.role === "assistant" ? (
                      <MessageResponse
                        key={index}
                        className="break-words text-sm"
                        isAnimating={busy && message.id === messages.at(-1)?.id}
                      >
                        {part.text}
                      </MessageResponse>
                    ) : (
                      <p className="whitespace-pre-wrap break-words" key={index}>
                        {part.text}
                      </p>
                    )
                  ) : null,
                )}
              </MessageContent>
              {message.role === "assistant" && message.id !== "welcome" && !busy && (
                <MessageActions>
                  <MessageAction
                    tooltip="Copier la réponse"
                    label="Copier la réponse"
                    onClick={() => {
                      void navigator.clipboard
                        .writeText(
                          message.parts
                            .filter((p) => p.type === "text")
                            .map((p) => p.text)
                            .join(""),
                        )
                        .catch(() => setCopyError(true));
                    }}
                  >
                    <Copy className="size-3.5" />
                  </MessageAction>
                </MessageActions>
              )}
            </Message>
          ))}
          {!busy && messages.at(-1)?.role === "assistant" && (
            <div className="mt-1 rounded-2xl border border-border/70 bg-muted/35 p-3">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {messages.length === 1 ? "Quelques questions pour commencer" : "Pour continuer"}
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="outline"
                    size="sm"
                    className="h-auto max-w-full whitespace-normal rounded-full border-primary/15 bg-background px-3 py-2 text-left text-xs leading-snug hover:border-moss hover:bg-moss/5"
                    onClick={() => send(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}
          {status === "submitted" && (
            <div role="status" className="text-sm text-muted-foreground">
              <Shimmer>Je prépare votre conseil…</Shimmer>
            </div>
          )}
          {error && (
            <p role="alert" className="text-sm leading-relaxed text-destructive">
              {error.message || "La connexion a été interrompue. Réessayez plus tard."}
            </p>
          )}
          {copyError && (
            <p role="status" className="text-xs text-muted-foreground">
              La copie n’est pas disponible dans ce navigateur.
            </p>
          )}
        </ConversationContent>
        <ConversationScrollButton aria-label="Dernier message" title="Dernier message" />
      </Conversation>
      <div className="mx-auto w-full max-w-4xl shrink-0 border-t border-border p-3 md:p-6">
        <PromptInput onSubmit={({ text }) => send(text)} className="rounded-2xl">
          <PromptInputTextarea
            ref={textarea}
            aria-label="Votre question de jardinage"
            placeholder="Votre question sur le jardin…"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={ASSISTANT_MAX_MESSAGE}
            className="min-h-16 max-h-28 text-base"
          />
          <PromptInputFooter className="justify-between">
            <Button
              variant="ghost"
              size="icon-sm"
              title="Confidentialité et conseils"
              aria-label="Confidentialité et conseils"
              aria-expanded={privacy}
              onClick={() => setPrivacy(!privacy)}
            >
              <Info className="size-4" />
            </Button>
            <PromptInputSubmit
              status={status}
              aria-label={busy ? "Arrêter la réponse" : "Envoyer la question"}
              title={busy ? "Arrêter la réponse" : "Envoyer la question"}
              onStop={() => {
                void stop();
                sending.current = false;
              }}
              disabled={!busy && !input.trim()}
              className="size-9 rounded-full"
            />
          </PromptInputFooter>
        </PromptInput>
        {privacy && (
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Assistant IA : conseils indicatifs, sans météo en direct. Vos questions sont transmises
            à notre service IA pour répondre, sans enregistrement des échanges par Blondel Jardin.
            La discussion disparaît à l’actualisation. Évitez les données personnelles. Des
            compteurs techniques temporaires limitent les abus. Pour toute question sur vos données
            : 07 83 55 19 69.
          </p>
        )}
        {!privacy && (
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            Conseils IA · Ne partagez pas de données personnelles
          </p>
        )}
      </div>
    </section>
  );
}
