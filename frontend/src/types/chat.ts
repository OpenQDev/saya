export interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
  type?: string;
  userPrompt?: string;
  sqlQuery?: string;
  items?: Record<string, any>[];
  generatedChatListId?: number;
  tableData?: {
    headers: string[];
    rows: string[][];
  };
  error?: boolean;
  errorType?: string;
  errorMessage?: string;
  errorDetails?: any;
  currentStep?: string;
}
