import { getInfoAboutAnyPotentialGithubData } from "./getInfoAboutAnyPotentialGithubData.js";

export const handleToolUse = async (
  toolName: string,
  toolArgs: any,
  ws: any,
  userId: string,
  prompt: string
): Promise<any> => {
  switch (toolName) {
    case "getInfoAboutAnyPotentialGithubData":
      return await getInfoAboutAnyPotentialGithubData(
        toolArgs,
        ws,
        userId,
        prompt
      );
    default:
      throw new Error(`Tool ${toolName} not found`);
  }
};
