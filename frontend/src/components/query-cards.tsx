import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const STEPS = [
  { key: "thinking", label: "Generating SQL query" },
  { key: "executing_query", label: "Executing database query" },
  { key: "processing_results", label: "Processing results" },
] as const;

const STEP_KEYS = STEPS.map((s) => s.key);

function getStepStatus(
  stepKey: string,
  currentStep?: string
): "completed" | "active" | "pending" {
  if (!currentStep) return "completed";
  const currentIdx = STEP_KEYS.indexOf(currentStep as (typeof STEP_KEYS)[number]);
  const stepIdx = STEP_KEYS.indexOf(stepKey as (typeof STEP_KEYS)[number]);
  if (currentIdx === -1) return "pending";
  if (stepIdx < currentIdx) return "completed";
  if (stepIdx === currentIdx) return "active";
  return "pending";
}

function CheckIcon() {
  return (
    <svg
      className="w-3 h-3 text-white"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

interface QueryCardsProps {
  userPrompt?: string;
  sqlQuery?: string;
  isLoading?: boolean;
  isLastMessage?: boolean;
  currentStep?: string;
}

export function QueryCards({
  userPrompt,
  sqlQuery,
  isLoading = false,
  isLastMessage = false,
  currentStep,
}: QueryCardsProps) {
  const showProgress = isLastMessage && isLoading && !!currentStep;

  return (
    <>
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
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {sqlQuery && (
        <div className="flex justify-center mb-2">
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

      {showProgress && (
        <div className="flex justify-center mb-4">
          <div className="max-w-3xl w-full">
            <div className="space-y-2 py-2 px-1">
              {STEPS.map((step) => {
                const status = getStepStatus(step.key, currentStep);
                return (
                  <div key={step.key} className="flex items-center gap-3">
                    {status === "completed" && (
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                        <CheckIcon />
                      </div>
                    )}
                    {status === "active" && (
                      <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin shrink-0" />
                    )}
                    {status === "pending" && (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-200 shrink-0" />
                    )}
                    <span
                      className={`text-sm ${
                        status === "completed"
                          ? "text-green-700"
                          : status === "active"
                            ? "text-blue-700 font-medium"
                            : "text-gray-400"
                      }`}
                    >
                      {step.label}
                      {status === "active" && "..."}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
