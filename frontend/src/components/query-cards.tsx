import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface QueryCardsProps {
  userPrompt?: string;
  sqlQuery?: string;
  isLoading?: boolean;
  isLastMessage?: boolean;
}

export function QueryCards({
  userPrompt,
  sqlQuery,
  isLoading = false,
  isLastMessage = false,
}: QueryCardsProps) {
  return (
    <>
      {/* Matching Process Card - Centered */}
      {userPrompt && (
        <div className="flex justify-center pb-1">
          <div className="max-w-3xl w-full">
            <Card className="bg-gray-50 border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  Matching Process
                </CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Here's what you asked me to find:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-green-100 px-4 py-2 rounded-full text-xs w-fit">
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {userPrompt}
                  </p>
                </div>
                {/* Show loading indicator if this is the last message and we're loading */}
                {isLastMessage && isLoading && (
                  <div className="mt-3 flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                    <p className="text-sm text-gray-600">
                      Deploying AI agent...
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* SQL Query Card - Centered */}
      {sqlQuery && (
        <div className="flex justify-center mb-6">
          <div className="max-w-3xl w-full">
            <Card className="bg-gray-50 border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                  </svg>
                  SQL Query
                </CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Here's what I'm thinking to answer your question:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-100 p-3 rounded-md text-sm font-mono overflow-x-auto">
                  <code>{sqlQuery}</code>
                </pre>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
