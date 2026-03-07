import { Chat, GoogleGenAI } from "@google/genai";
import {
  getActorSystemPrompt,
  getMonitorQueryPrompt,
} from "../promptConsts.js";

export class MonitorAgent {
  monitorChat: Chat;

  constructor(genAi: GoogleGenAI, mySchemaContext: string, tools: any[]) {
    this.monitorChat = genAi.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `You are a monitoring agent for this a chat with this sytem prompt: ${mySchemaContext} and these tools: ${JSON.stringify(
          tools
        )}
          
          
          You'll recieve info about the chat and the user's input and you'll need to help create a query plan, and then at the end of the chat analyze the chat and iterate on the prompts for next time.`,
      },
    });
  }

  async getQueryPlan(history: any[]) {
    const monitorChatResponse = await this.monitorChat.sendMessage({
      message: getMonitorQueryPrompt(history),
    });

    const queryPlan =
      monitorChatResponse?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    console.log("This is my query plan", queryPlan);
    return queryPlan;
  }
  async evaluateChat({
    message,
    type,
    actor,
  }: {
    message: string;
    type: string;
    actor: Chat;
  }) {
    const messageHistory = actor.getHistory();
    const analysis = await this.monitorChat.sendMessage({
      message: `Here's the message history: ${JSON.stringify(
        messageHistory
      )} that returned this message: ${message}, of type ${type}, The query plan prompt used for this was ${getMonitorQueryPrompt(
        []
      )}, the actor system prompt was ${getActorSystemPrompt("sample schema")}`,
    });
  }
}
