import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface ErrorCardsProps {
  error?: boolean;
  errorMessage?: string;
  errorType?: string;
  errorDetails?: any;
  items?: any[];
  hasResults?: boolean;
}

export function ErrorCards({
  error,
  errorMessage,
  errorType,
  errorDetails,
  items,
  hasResults,
}: ErrorCardsProps) {
  return (
    <>
      {/* Specific Error Card - When backend returns specific error */}
      {error && errorMessage && (
        <div className="flex justify-center">
          <div className="max-w-4xl w-full">
            <Card
              className={`${
                errorType === "database_error"
                  ? "bg-red-50 border-red-200"
                  : errorType === "query_error"
                  ? "bg-orange-50 border-orange-200"
                  : errorType === "no_results"
                  ? "bg-yellow-50 border-yellow-200"
                  : errorType === "network_error"
                  ? "bg-red-50 border-red-200"
                  : errorType === "insufficient_credits"
                  ? "bg-red-50 border-red-200"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <CardHeader className="pb-3">
                <CardTitle
                  className={`text-lg ${
                    errorType === "database_error"
                      ? "text-red-700"
                      : errorType === "query_error"
                      ? "text-orange-700"
                      : errorType === "no_results"
                      ? "text-yellow-700"
                      : errorType === "network_error"
                      ? "text-red-700"
                      : errorType === "insufficient_credits"
                      ? "text-red-700"
                      : "text-gray-700"
                  }`}
                >
                  {errorType === "database_error"
                    ? "Database Error"
                    : errorType === "query_error"
                    ? "Query Error"
                    : errorType === "no_results"
                    ? "No Results Found"
                    : errorType === "network_error"
                    ? "Network Error"
                    : errorType === "insufficient_credits"
                    ? "Insufficient Credits"
                    : "Error"}
                </CardTitle>
                <CardDescription
                  className={
                    errorType === "database_error"
                      ? "text-red-600"
                      : errorType === "query_error"
                      ? "text-orange-600"
                      : errorType === "no_results"
                      ? "text-yellow-600"
                      : errorType === "network_error"
                      ? "text-red-600"
                      : errorType === "insufficient_credits"
                      ? "text-red-600"
                      : "text-gray-600"
                  }
                >
                  {errorMessage}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`p-3 rounded-md text-sm ${
                    errorType === "database_error"
                      ? "bg-red-100"
                      : errorType === "query_error"
                      ? "bg-orange-100"
                      : errorType === "no_results"
                      ? "bg-yellow-100"
                      : errorType === "network_error"
                      ? "bg-red-100"
                      : errorType === "insufficient_credits"
                      ? "bg-red-100"
                      : "bg-gray-100"
                  }`}
                >
                  <p
                    className={
                      errorType === "database_error"
                        ? "text-red-700"
                        : errorType === "query_error"
                        ? "text-orange-700"
                        : errorType === "no_results"
                        ? "text-yellow-700"
                        : errorType === "network_error"
                        ? "text-red-700"
                        : errorType === "insufficient_credits"
                        ? "text-red-700"
                        : "text-gray-700"
                    }
                  >
                    {errorType === "database_error" &&
                      "The database connection or query failed. This could be due to:"}
                    {errorType === "query_error" &&
                      "There was an issue with the SQL query. This could be due to:"}
                    {errorType === "no_results" &&
                      "Your query was executed successfully but no matching data was found. This could mean:"}
                    {errorType === "network_error" &&
                      "There was a network or connection issue. This could be due to:"}
                    {errorType === "insufficient_credits" &&
                      "You have run out of search credits. To continue searching contact support"}
                    {!errorType &&
                      "An error occurred while processing your request."}
                  </p>

                  {errorType === "database_error" && (
                    <ul className="list-disc list-inside mt-2 text-red-600 space-y-1">
                      <li>Database server is down or unreachable</li>
                      <li>Invalid SQL syntax in the generated query</li>
                      <li>Database permissions or access issues</li>
                      <li>Service temporarily unavailable</li>
                    </ul>
                  )}

                  {errorType === "query_error" && (
                    <ul className="list-disc list-inside mt-2 text-orange-600 space-y-1">
                      <li>Invalid SQL syntax</li>
                      <li>Unsupported query operations</li>
                      <li>Missing or incorrect table/column references</li>
                      <li>Query complexity limits exceeded</li>
                    </ul>
                  )}

                  {errorType === "no_results" && (
                    <ul className="list-disc list-inside mt-2 text-yellow-600 space-y-1">
                      <li>Search criteria are too specific</li>
                      <li>No users match the given parameters</li>
                      <li>Database doesn't contain matching records</li>
                      <li>Try using broader search terms</li>
                    </ul>
                  )}

                  {errorType === "network_error" && (
                    <ul className="list-disc list-inside mt-2 text-red-600 space-y-1">
                      <li>Internet connection issues</li>
                      <li>Database server network problems</li>
                      <li>Service temporarily unavailable</li>
                      <li>Request timeout</li>
                    </ul>
                  )}

                  {errorDetails && (
                    <div className="mt-3 p-2 bg-gray-50 rounded border">
                      <p className="text-xs text-gray-600 font-mono">
                        Details: {JSON.stringify(errorDetails, null, 2)}
                      </p>
                    </div>
                  )}

                  <p
                    className={`mt-2 ${
                      errorType === "database_error"
                        ? "text-red-700"
                        : errorType === "query_error"
                        ? "text-orange-700"
                        : errorType === "no_results"
                        ? "text-yellow-700"
                        : errorType === "network_error"
                        ? "text-red-700"
                        : errorType === "insufficient_credits"
                        ? "text-red-700"
                        : "text-gray-700"
                    }`}
                  >
                    {errorType === "database_error" &&
                      "Please try again in a moment or contact support if the issue persists."}
                    {errorType === "query_error" &&
                      "Please rephrase your question or try a different approach."}
                    {errorType === "no_results" &&
                      "Try broadening your search criteria or using different keywords."}
                    {errorType === "network_error" &&
                      "Please check your connection and try again."}
                    {errorType === "insufficient_credits" &&
                      "Please contact support to request additional search credits."}
                    {!errorType &&
                      "Please try again or rephrase your question."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* No Results Error Card - Centered - Only show if no specific error */}
      {items && items.length === 0 && !error && !errorMessage && (
        <div className="flex justify-center">
          <div className="max-w-4xl w-full">
            <Card className="bg-red-50 border-red-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-red-700">
                  No Results Found
                </CardTitle>
                <CardDescription className="text-red-600">
                  The query was executed but returned no matching data.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-red-100 p-3 rounded-md text-sm">
                  <p className="text-red-700">
                    No results were found for your query. This could mean:
                  </p>
                  <ul className="list-disc list-inside mt-2 text-red-600 space-y-1">
                    <li>The search criteria were too specific</li>
                    <li>No users match the given parameters</li>
                    <li>The database doesn't contain matching records</li>
                  </ul>
                  <p className="text-red-700 mt-2">
                    Try broadening your search criteria or using different
                    keywords.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
