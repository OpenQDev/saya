import { saveGeneratedChatList, stripEmails } from "../toolConfigs.js";
import { return_result_array } from "./config.js";

const QUERY_TIMEOUT_MS = 25_000;

export const getInfoAboutAnyPotentialGithubData = async (
  params: any,
  ws: any,
  userId: string,
  prompt: string
) => {
  const { sqlQuery } = params as { sqlQuery: string };

  try {
    ws.send(JSON.stringify({ type: "sql_query", message: { sqlQueryUsed: sqlQuery } }));
    ws.send(JSON.stringify({ type: "executing_query" }));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), QUERY_TIMEOUT_MS);

    let response: Response;
    try {
      response = await fetch(`${process.env.GITGURU_URL}/wildcard`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sqlQuery, arguments: [] }),
        signal: controller.signal,
      });
    } catch (fetchError: any) {
      clearTimeout(timeoutId);
      if (fetchError.name === "AbortError") {
        return {
          error: true,
          errorType: "database_error",
          errorMessage: `Query timed out after ${QUERY_TIMEOUT_MS / 1000}s. Try a simpler query with a smaller LIMIT.`,
          sqlQueryUsed: sqlQuery,
          details: { status: 408, statusText: "Request Timeout", errorDetails: "Query exceeded time limit" },
        };
      }
      throw fetchError;
    }
    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorDetails = "";
      try {
        const responseJson = await response.json();
        errorDetails = responseJson.error || responseJson.message || `HTTP ${response.status}`;
      } catch {
        errorDetails = `HTTP ${response.status}: ${response.statusText}`;
      }
      return {
        error: true,
        errorType: "database_error",
        errorMessage: `Database query failed: ${errorDetails}`,
        sqlQueryUsed: sqlQuery,
        details: { status: response.status, statusText: response.statusText, errorDetails },
      };
    }

    const data = await response.json();

    if (!data || (Array.isArray(data) && data.length === 0)) {
      return {
        error: true,
        errorType: "no_results",
        errorMessage: "No results found for the given query",
        sqlQueryUsed: sqlQuery,
        details: { message: "Query executed successfully but returned no data" },
      };
    }

    if (data.error) {
      return {
        error: true,
        errorType: "query_error",
        errorMessage: `Query execution failed: ${data.error}`,
        sqlQueryUsed: sqlQuery,
        details: data,
      };
    }

    ws.send(JSON.stringify({ type: "processing_results" }));

    const items = (data ?? []).map(stripEmails);
    const generatedListId = await saveGeneratedChatList(items, userId, sqlQuery, prompt);

    ws.send(
      JSON.stringify({
        type: return_result_array.name,
        message: { generatedListId, encrypted: true, items },
      })
    );

    return { alreadySent: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
    return {
      error: true,
      errorType: "network_error",
      errorMessage: `Network or connection error: ${errorMessage}`,
      sqlQueryUsed: sqlQuery,
      details: { originalError: errorMessage },
    };
  }
};
