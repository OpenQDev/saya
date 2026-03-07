import { type GenerateContentResponse } from "@google/genai";
import { respondAndReturn } from "./httpHelpers.js";
import { handleToolUse } from "./tools/handleToolUse.js";
import { return_result_array } from "./tools/config.js";

export const stripEmails = (item: any) => {
  const itemKeys = Object.keys(item);
  const itemKeysWithoutEmails = itemKeys.filter(
    (key) => !key.includes("email")
  );
  return itemKeysWithoutEmails.reduce((acc: any, key: string) => {
    acc[key] = item[key];
    return {
      ...acc,
      decrypted: false,
    };
  }, {});
};

export const saveGeneratedChatList = async (
  items: any[],
  userId: string,
  sqlQuery: string,
  prompt: string
) => {
  try {
    const githubUserIds = [];
    for (const item of items) {
      githubUserIds.push(item.internal_id);
    }

    // save the result to the database using the gogitguru endpoint
    const response = await fetch(
      `${process.env.GITGURU_URL}/save-generated-chat-list-by-user-id`,
      {
        method: "POST",
        body: JSON.stringify({
          clerk_user_id: userId,
          github_user_ids: githubUserIds,
          sql_query: "",
          chat_name: prompt,
        }),
      }
    );
    const data = await response.json();
    return data.generated_chat_list_id;
  } catch (error) {
    console.error("Error saving generated chat list:", error);
  }
};

export const handleChatResponse = async (
  genAIResponse: GenerateContentResponse,
  ws: any,
  chat: any,
  userId: string,
  prompt?: string
  // monitor: any
) => {
  let sqlQuery = "";
  const response = genAIResponse.candidates?.[0]?.content;

  const functionCalls = genAIResponse.functionCalls;

  if (!functionCalls || functionCalls.length === 0) {
    console.log("💭 No function calls detected, returning direct response");

    respondAndReturn({
      ws,
      message: response?.parts?.[0]?.text ?? "",
      type: "chat_response",
      actor: chat,
    });
    return;
  }

  const toolExecutionPromises = functionCalls
    ?.filter((elem) => elem.name !== "return_result_array")
    ?.map(async (functionCall: any) => {
      try {
        const { name, args } = functionCall;
        console.log("handleToolUse");
        const toolResult = await handleToolUse(
          name,
          args,
          ws,
          userId,
          prompt as string
        );

        return {
          functionResponse: {
            name: functionCall.name,
            response: toolResult,
          },
        };
      } catch (error) {
        console.error(
          `💥 Error executing function call ${functionCall.name}:`,
          error
        );
      }
      return null;
    });

  const toolResults = await Promise.all(toolExecutionPromises ?? []);
  const filteredResults = toolResults.filter((result) => result !== null);
  const toolResultsString = filteredResults
    .map((result) => JSON.stringify(result, null, 4))
    .join("\n");

  if (filteredResults.length === 0) {
    const finalArrayFunctionCall = functionCalls.find(
      (elem) => elem.name === "return_result_array"
    );
    if (finalArrayFunctionCall) {
      const { args } = finalArrayFunctionCall;

      const argItems = Array.isArray(args?.items) ? args?.items : [];
      const items = argItems.map(stripEmails);

      const generatedListId = await saveGeneratedChatList(
        items,
        userId,
        sqlQuery as string,
        prompt as string
      );

      const result = {
        ...args,
        items,
        generatedListId,
      };

      return respondAndReturn({
        message: JSON.stringify(result),
        type: return_result_array.name,
        ws,
        actor: chat,
      });
    } else {
      if (response?.parts?.[0]?.text) {
        respondAndReturn({
          ws,
          message: response?.parts?.[0]?.text ?? "",
          type: "chat_response",
          actor: chat,
        });
      } else {
        respondAndReturn({
          ws,
          message: response?.parts?.[0]?.text ?? "",
          type: "chat_response",
          actor: chat,
        });
      }
    }
    return;
  }

  for (const elem of filteredResults) {
    const response = elem?.functionResponse?.response;
    if (response?.alreadySent) {
      return;
    }
    if (response?.error) {
      return respondAndReturn({
        ws,
        message: JSON.stringify(response),
        type: "error",
      });
    }
    if (
      Array.isArray(response?.items) &&
      response.items?.length > 0 &&
      typeof response.sqlQueryUsed === "string"
    ) {
      const argItems = Array.isArray(response?.items) ? response?.items : [];
      const items = argItems.map(stripEmails);
      const generatedListId = await saveGeneratedChatList(
        items,
        userId,
        sqlQuery as string,
        prompt as string
      );
      const newResponse = {
        ...response,
        items,
        generatedListId,
      };

      return respondAndReturn({
        ws,
        message: JSON.stringify(newResponse),
        type: return_result_array.name,
        encrypted: true,
      });
    }
  }

  const digestedToolResult = await chat.sendMessage({
    message: `Here is the result of the tools you called: ${toolResultsString} \n\n
        Now you can use the result to answer the user's question, ideally by using the return_result_array tool.`,
  });
};
