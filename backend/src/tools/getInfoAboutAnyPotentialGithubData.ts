import { saveGeneratedChatList, stripEmails } from "../toolConfigs.js";
import { return_result_array } from "./config.js";

export const getInfoAboutAnyPotentialGithubData = async (
  params: any,
  ws: any,
  userId: string,
  prompt: string
) => {
  const { sqlQuery } = params as {
    sqlQuery: string;
  }; // In a real app, you might call an external API. This is a simplified example.

  try {
    console.log("getInfoAboutAnyPotentialGithubData");
    ws.send(
      JSON.stringify({
        type: "sql_query",
        message: { sqlQueryUsed: sqlQuery },
      })
    );
    console.log("fetching");
    const response = await fetch(`${process.env.GITGURU_URL}/wildcard`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sqlQuery: sqlQuery,
        arguments: [],
      }),
    });
    console.log("response is ready");
    if (!response.ok) {
      console.error(
        "❌ GitGuru wildcard request failed with status:",
        response.status
      );
      let errorDetails = "";
      try {
        const responseJson = await response.json();
        errorDetails =
          responseJson.error ||
          responseJson.message ||
          `HTTP ${response.status}`;
      } catch (parseError) {
        errorDetails = `HTTP ${response.status}: ${response.statusText}`;
      }
      console.log("errorDetails ready");
      return {
        error: true,
        errorType: "database_error",
        errorMessage: `Database query failed: ${errorDetails}`,
        sqlQueryUsed: sqlQuery,
        details: {
          status: response.status,
          statusText: response.statusText,
          errorDetails,
        },
      };
    }

    const data = await response.json();
    console.log("data is ready");
    const items = data?.map(stripEmails) ?? [];
    const generatedListId = await saveGeneratedChatList(
      items,
      userId,
      sqlQuery,
      prompt
    );
    console.log("generatedListId is ready");
    ws.send(
      JSON.stringify({
        type: return_result_array.name,
        message: {
          generatedListId,
          encrypted: true,
          items: items,
        },
      })
    );
    console.log("data is ready");
    if (data?.length === 0) {
      console.log("data is empty");
      // Check if the response contains an error
      if (data.error) {
        return {
          error: true,
          errorType: "query_error",
          errorMessage: `Query execution failed: ${data.error}`,
          sqlQueryUsed: sqlQuery,
          details: data,
        };
      }

      // Check if data is empty or null
      if (!data || (Array.isArray(data) && data.length === 0)) {
        console.log("data is empty");
        return {
          error: true,
          errorType: "no_results",
          errorMessage: "No results found for the given query",
          sqlQueryUsed: sqlQuery,
          details: {
            message: "Query executed successfully but returned no data",
          },
        };
      }
      console.log("data is not empty");
      return {
        items: data ?? [],
        sqlQueryUsed: sqlQuery,
      };
    }
  } catch (error) {
    console.error("💥 Error in getInfoAboutAnyPotentialGithubData:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return {
      error: true,
      errorType: "network_error",
      errorMessage: `Network or connection error: ${errorMessage}`,
      sqlQueryUsed: sqlQuery,
      details: { originalError: errorMessage },
    };
  }
};
