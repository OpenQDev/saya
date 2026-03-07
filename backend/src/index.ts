import "dotenv/config";

import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { WebSocketServer } from "ws";
import { createServer } from "http";

import { FunctionCallingConfigMode, GoogleGenAI, Type } from "@google/genai";

import { handleChatResponse } from "./toolConfigs.js";
import {
  return_result_array,
  getInfoAboutAnyPotentialGithubData,
} from "./tools/config.js";
import getSchemaFromGitGuru from "./getSchemaFromGitGuru.js";
import { getActorSystemPrompt } from "./promptConsts.js";
import { URL } from "url";

const app = express();

const corsOptions = {
  origin: [process.env.VITE_FRONTEND_URL as string],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));
const server = createServer(app);

const wss = new WebSocketServer({ server });

app.set("trust proxy", true);

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// --- Gemini API Initialization ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_api_key_here") {
  console.error("Please set a valid GEMINI_API_KEY in your .env file");
  process.exit(1);
}

const genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const ANONYMOUS_USER_ID = "anonymous";

wss.on("connection", async (websocket, req) => {
  console.log("WebSocket connected");

  websocket.on("message", async (message) => {
    try {
      const parsedMessage = JSON.parse(message.toString());

      if (parsedMessage.type === "chat_message") {
        const { history } = parsedMessage;
        if (!history) {
          throw new Error("History is required.");
        }

        try {
          websocket.send(JSON.stringify({ type: "thinking" }));

          const mySchema = await getSchemaFromGitGuru();
          const mySchemaContext = getActorSystemPrompt(mySchema);

          const chat = genAI.chats.create({
            model: "gemini-2.5-flash",
            config: {
              temperature: 0,
              systemInstruction: mySchemaContext,
              toolConfig: {
                functionCallingConfig: {
                  mode: FunctionCallingConfigMode.ANY,
                },
              },
              tools: [
                {
                  functionDeclarations: [
                    return_result_array,
                    getInfoAboutAnyPotentialGithubData,
                  ],
                },
              ],
            },
          });
          const mostRecentMessage = [...history]
            .map((content: any) => {
              return content.parts[0].text;
            })
            .join("\n\n");
          console.log("mostRecentMessage", mostRecentMessage);
          const genAIResponse = await chat.sendMessage({
            message: mostRecentMessage,
          });
          console.log("handleChatResponse");
          await handleChatResponse(
            genAIResponse,
            websocket,
            chat,
            ANONYMOUS_USER_ID,
            mostRecentMessage
          );
        } catch (error) {
          console.error("Error processing chat message:", error);
          websocket.send(
            JSON.stringify({
              type: "error",
              message: "Error processing your message",
            })
          );
        }
      }
    } catch (error) {
      console.error("Error parsing message:", error);
      websocket.send(
        JSON.stringify({
          type: "error",
          message: "Invalid message format",
        })
      );
    }
  });

  websocket.on("close", () => {});
});

app.post("/api/user-count", async (req, res) => {
  const response = await fetch(`${process.env.GITGURU_URL}/wildcard`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sqlQuery: "SELECT count(*) FROM github_users;",
      arguments: [],
    }),
  });
  const data = await response.json();
  res.json(data);
});

app.post("/api/reveal-emails", async (req, res) => {
  const url = `${process.env.GITGURU_URL}/reveal-emails`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      github_user_ids: req.body.githubUserIds,
      generated_chat_list_id: req.body.generatedChatListId,
    }),
  });
  const data = await response.json();
  const emailsRevealedGithubUserIds = data.revealed_emails;
  res.json(emailsRevealedGithubUserIds ?? []);
});

app.post("/api/decrypt-emails-batch", async (req, res) => {
  const { emails_batch } = req.body;
  const decryptedEmails = emails_batch.map((emails: string) => {
    return [];
  });
  res.json(decryptedEmails);
});

app.post("/api/csv-download", async (req, res) => {
  res.json({ ok: true });
});

app.post("/api/get-generated-list", async (req, res) => {
  const { generated_list_id } = req.body;

  try {
    const response = await fetch(
      `${process.env.GITGURU_URL}/get-generated-list`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          generated_list_id: parseInt(generated_list_id),
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch generated list");
    }

    const data = await response.json();
    res.json(data ?? []);
  } catch (error) {
    console.error("Error fetching generated list:", error);
    res.status(500).json({ error: "Failed to fetch generated list" });
  }
});

app.post("/api/get-generated-chat-list-by-user-id", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.GITGURU_URL}/get-generated-chat-list-by-user-id`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clerk_user_id: ANONYMOUS_USER_ID,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      res.status(response.status).json({
        error: errorData.error || "Failed to fetch generated chat lists",
      });
      return;
    }

    const data = await response.json();
    res.status(200).json(data.lists ? data : { lists: [] });
  } catch (error) {
    console.error("Error in get-generated-chat-list-by-user-id proxy:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.use("/api", (req, res) => {
  res.status(404).json({
    error: "API endpoint not found",
    path: req.path,
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.path,
  });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error("Error:", err, err.message);
  res.status(500).json({
    error: "Internal server error",
    message: err.message,
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
