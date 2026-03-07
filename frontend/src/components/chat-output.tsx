import type { ChatMessage } from "../types/chat";
import { QueryCards } from "./query-cards";
import { ErrorCards } from "./error-cards";
import { NoDataCard } from "./no-data-card";
import { DataTable } from "./data-table";

interface ChatOutputProps {
  chatHistory: ChatMessage[];
  isLoading: boolean;
}

export function ChatOutput({ chatHistory, isLoading }: ChatOutputProps) {
  // Helper function to clean up bio text

  return (
    <div className="flex-1 p-4 space-y-4">
      <div className="w-full">
        {" "}
        {chatHistory.map((item, index) => {
          if (
            !item.userPrompt &&
            !item.sqlQuery &&
            (!item.items || item.items.length === 0) &&
            item.role === "model"
          ) {
            console.log("empty message error card");
          }
          return (
            <div key={index} className="space-y-4">
              {/* Query Cards Component */}
              <QueryCards
                userPrompt={item.userPrompt}
                sqlQuery={item.sqlQuery}
                isLoading={isLoading}
                isLastMessage={index === chatHistory.length - 1}
                currentStep={item.currentStep}
              />

              {/* Error Cards Component */}
              <ErrorCards
                error={item.error}
                errorMessage={item.errorMessage}
                errorType={item.errorType}
                errorDetails={item.errorDetails}
                items={item.items}
              />

              {/* Table Data - Full Width */}
              {item.generatedChatListId && (
                <DataTable generatedChatListId={item.generatedChatListId} />
              )}
            </div>
          );
        })}
      </div>

      {/* No Data Found Message - Only show if no messages have data and no errors */}
    </div>
  );
}
