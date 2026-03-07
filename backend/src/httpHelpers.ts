import { Chat } from "@google/genai";

export const respondAndReturn = ({
  ws,
  message,
  type,
  actor,
  encrypted,
}: {
  ws: any;
  message: string;
  type: string;
  actor?: Chat;
  encrypted?: boolean;
}) => {
  ws.send(JSON.stringify({ message, type, encrypted }));
  /* monitor.evaluateChat(
    {
      actor,
      message,
      type,

    }
  )*/
};
