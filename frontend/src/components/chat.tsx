import { useState, useCallback } from "react";
import { ChatInput } from "./chat-input";
import { ChatOutput } from "./chat-output";
import type { ChatMessage } from "../types/chat";
import useWebSocket, { ReadyState } from "react-use-websocket";

const WEBSOCKET_URL_SERVER = import.meta.env.VITE_WEBSOCKET_URL_SERVER;

const PROGRESS_EVENTS = new Set([
  "thinking",
  "sql_query",
  "executing_query",
  "processing_results",
]);
const TERMINAL_EVENTS = new Set([
  "return_result_array",
  "error",
  "chat_response",
]);

function updateLastModelMessage(
  history: ChatMessage[],
  updater: (msg: ChatMessage) => ChatMessage
): ChatMessage[] {
  const updated = [...history];
  for (let i = updated.length - 1; i >= 0; i--) {
    if (updated[i].role === "model" && updated[i].currentStep) {
      updated[i] = updater(updated[i]);
      return updated;
    }
  }
  return updated;
}

export function Chat() {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { sendMessage, readyState } = useWebSocket(WEBSOCKET_URL_SERVER, {
    shouldReconnect: () => true,
    retryOnError: true,
    onMessage: (event) => {
      try {
        const data = JSON.parse(event.data);

        if (PROGRESS_EVENTS.has(data.type)) {
          setChatHistory((prev) =>
            updateLastModelMessage(prev, (msg) => {
              const patch: Partial<ChatMessage> = { currentStep: data.type };
              if (data.type === "sql_query") {
                patch.sqlQuery = data.message.sqlQueryUsed;
                patch.currentStep = "executing_query";
              }
              return { ...msg, ...patch };
            })
          );
          return;
        }

        if (data.type === "return_result_array") {
          setChatHistory((prev) =>
            updateLastModelMessage(prev, (msg) => {
              const parsedData = data.message;
              const patch: Partial<ChatMessage> = {
                items: parsedData.items,
                generatedChatListId: parsedData.generatedListId,
                currentStep: undefined,
              };
              if (parsedData.items?.length > 0) {
                const headers = Object.keys(parsedData.items[0]);
                patch.tableData = {
                  headers,
                  rows: parsedData.items.map((item: Record<string, any>) =>
                    headers.map((h) => String(item[h] ?? ""))
                  ),
                };
              }
              return { ...msg, ...patch };
            })
          );
          setIsLoading(false);
          return;
        }

        if (data.type === "error") {
          setChatHistory((prev) =>
            updateLastModelMessage(prev, (msg) => {
              let patch: Partial<ChatMessage> = {
                error: true,
                currentStep: undefined,
              };
              try {
                const parsed = JSON.parse(data.message);
                patch.errorType = parsed.errorType;
                patch.errorMessage = parsed.errorMessage;
                patch.errorDetails = parsed.details;
                patch.sqlQuery = parsed.sqlQueryUsed || msg.sqlQuery;
              } catch {
                patch.errorType = "processing_error";
                patch.errorMessage =
                  "An error occurred while processing your request";
              }
              return { ...msg, ...patch };
            })
          );
          setIsLoading(false);
          return;
        }

        if (data.type === "chat_response") {
          setChatHistory((prev) =>
            updateLastModelMessage(prev, (msg) => ({
              ...msg,
              parts: [{ text: data.message }],
              currentStep: undefined,
            }))
          );
          setIsLoading(false);
          return;
        }
      } catch (error) {
        console.error("Error communicating with the backend:", error);
        setChatHistory((prev) => [
          ...prev,
          {
            role: "model" as const,
            parts: [
              { text: "Sorry, I ran into an error. Please try again." },
            ],
          },
        ]);
        setIsLoading(false);
      }
    },
  });

  const handleSendMessage = useCallback(
    async (message: string) => {
      if (message.trim() === "" || isLoading) return;

      const userMessage: ChatMessage = {
        role: "user",
        parts: [{ text: message }],
        userPrompt: message,
      };
      const modelPlaceholder: ChatMessage = {
        role: "model",
        parts: [{ text: "" }],
        currentStep: "thinking",
      };

      const displayHistory = [...chatHistory, userMessage, modelPlaceholder];
      setChatHistory(displayHistory);
      setIsLoading(true);

      if (readyState !== ReadyState.OPEN) {
        console.log("WebSocket is not connected");
        return;
      }

      const serverHistory = [...chatHistory, userMessage].filter(
        (msg) => msg.role === "user" || !msg.currentStep
      );
      sendMessage(
        JSON.stringify({
          type: "chat_message",
          history: serverHistory,
        })
      );
    },
    [chatHistory, isLoading, readyState, sendMessage]
  );

  return (
    <div className="flex flex-col h-full">
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      <ChatOutput chatHistory={chatHistory} isLoading={isLoading} />
    </div>
  );
}
