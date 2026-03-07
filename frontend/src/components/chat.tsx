import { useState, useCallback } from "react";
import { ChatInput } from "./chat-input";
import { ChatOutput } from "./chat-output";
import type { ChatMessage } from "../types/chat";
import useWebSocket, { ReadyState } from "react-use-websocket";

const WEBSOCKET_URL_SERVER = import.meta.env.VITE_WEBSOCKET_URL_SERVER;

export function Chat() {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { sendMessage, readyState } = useWebSocket(WEBSOCKET_URL_SERVER, {
    shouldReconnect: () => true,
    retryOnError: true,
    onMessage: (event) => {
      try {
        const data = JSON.parse(event.data);

        const aiResponse: ChatMessage = {
          role: "model",
          parts: [{ text: data.message }],
          type: data.type,
          sqlQuery: "",
        };

        if (data.type === "user_message") {
          aiResponse.userPrompt = data.message;
        }
        if (data.type === "sql_query") {
          aiResponse.sqlQuery = data.message.sqlQueryUsed;
        }

        if (data.type === "return_result_array") {
          try {
            const parsedData = data.message;

            aiResponse.items = parsedData.items;
            aiResponse.generatedChatListId = parsedData.generatedListId;

            if (parsedData.items && parsedData.items.length > 0) {
              const headers = Object.keys(parsedData.items[0]);
              const rows = parsedData.items.map((item: Record<string, any>) =>
                headers.map((header) => String(item[header] || ""))
              );

              aiResponse.tableData = {
                headers,
                rows,
              };
            }
          } catch (parseError) {
            console.error("Error parsing structured data:", parseError);
            aiResponse.parts = [{ text: data.message }];
          }
        }

        if (data.type === "error") {
          try {
            const parsedError = JSON.parse(data.message);

            aiResponse.error = true;
            aiResponse.errorType = parsedError.errorType;
            aiResponse.errorMessage = parsedError.errorMessage;
            aiResponse.errorDetails = parsedError.details;
            aiResponse.sqlQuery = parsedError.sqlQueryUsed;
          } catch (parseError) {
            console.error("Error parsing error data:", parseError);
            aiResponse.error = true;
            aiResponse.errorType = "processing_error";
            aiResponse.errorMessage =
              "An error occurred while processing your request";
            aiResponse.parts = [{ text: data.message }];
            console.log("error", data, "my server error");
          }
        }
        setChatHistory((prevHistory) => {
          return [...prevHistory, aiResponse];
        });

        if (
          data.type === "return_result_array" ||
          data.type === "error" ||
          data.type === "chat_response"
        ) {
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error communicating with the backend:", error);
        const errorMsg: ChatMessage = {
          role: "model",
          parts: [{ text: "Sorry, I ran into an error. Please try again." }],
        };
        setChatHistory((prevHistory) => {
          return [...prevHistory, errorMsg];
        });
        setIsLoading(false);
      }
    },
  });

  const handleSendMessage = useCallback(
    async (message: string) => {
      if (message.trim() === "" || isLoading) return;

      const newHistory: ChatMessage[] = [
        ...chatHistory,
        { role: "user", parts: [{ text: message }], userPrompt: message },
      ];
      setChatHistory(newHistory);
      setIsLoading(true);

      if (readyState !== ReadyState.OPEN) {
        console.log("WebSocket is not connected");
        return;
      }

      sendMessage(
        JSON.stringify({
          type: "chat_message",
          history: newHistory,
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
