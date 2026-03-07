import { useState } from "react";
import { SayaIntroButton } from "./saya-intro-button";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [hasInteracted, setHasInteracted] = useState(false);
  const [searchInitiated, setSearchInitiated] = useState(false);

  const examplePrompts = [
    "find react developers with 5+ years experience",
    "show me python developers in san francisco",
    "find full-stack developers who know typescript",
    "search for mobile developers with react native",
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim() === "" || isLoading || searchInitiated) return;

    setHasInteracted(true);
    setSearchInitiated(true);
    onSendMessage(message);
    setMessage("");
  };

  const handleExampleClick = (prompt: string) => {
    if (searchInitiated) return;

    setMessage(prompt);
    setHasInteracted(true);
  };

  if (hasInteracted) {
    return (
      <div className="p-6">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
          <div className="relative">
            <textarea
              value={message}
              onChange={(e) => !searchInitiated && setMessage(e.target.value)}
              placeholder={
                searchInitiated
                  ? "Search in progress... Please reload page to search again"
                  : "type prompt to find developers.."
              }
              autoFocus={!searchInitiated}
              rows={2}
              disabled={searchInitiated}
              className={`w-full p-4 border border-gray-500 rounded-xl focus:outline-none transition-all duration-200 text-gray-700 placeholder-gray-400 text-lg resize-none ${
                searchInitiated
                  ? "opacity-50 cursor-not-allowed bg-gray-100"
                  : ""
              }`}
              style={{
                background: searchInitiated
                  ? "rgba(243, 244, 246, 0.8)"
                  : "linear-gradient(45deg, rgba(255, 107, 107, 0.15), rgba(78, 205, 196, 0.15), rgba(69, 183, 209, 0.15), rgba(150, 206, 180, 0.15), rgba(254, 202, 87, 0.15), rgba(255, 159, 243, 0.15), rgba(84, 160, 255, 0.15), rgba(95, 39, 205, 0.15), rgba(0, 210, 211, 0.15), rgba(255, 159, 67, 0.15))",
                backgroundSize: "400% 400%",
                animation: searchInitiated
                  ? "none"
                  : "iridescent-shift 20s ease-in-out infinite",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !searchInitiated) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
            />
            <div
              className={`absolute bottom-3 right-3 p-2 rounded-full transition-colors duration-200 ${
                searchInitiated
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-900 cursor-pointer hover:bg-gray-800"
              }`}
              onClick={(e) => {
                e.preventDefault();
                if (!isLoading && message.trim() !== "" && !searchInitiated) {
                  handleSubmit(e as any);
                }
              }}
              style={{
                opacity:
                  isLoading || message.trim() === "" || searchInitiated
                    ? 0.5
                    : 1,
                pointerEvents:
                  isLoading || message.trim() === "" || searchInitiated
                    ? "none"
                    : "auto",
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
              </svg>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-6 overflow-hidden relative">
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <SayaIntroButton />
      </div>

      <div className="w-full max-w-4xl text-center">
        <div className="flex items-center justify-center gap-2 p-4 -mb-3 -ml-[1rem]">
          <img
            src="/saya.png"
            alt="Saya Logo"
            className="h-18 w-18 object-contain"
          />
          <span className="text-sidebar-foreground text-3xl font-medium -ml-1 mb-[2px]">
            saya
          </span>
        </div>
        <h1
          className="text-[15px] font-light text-gray-900 mb-12"
          style={{ fontSize: "32px" }}
        >
          Deep research to find your next developer
        </h1>

        <form onSubmit={handleSubmit} className="mb-12">
          <div className="relative max-w-3xl mx-auto">
            <textarea
              value={message}
              onChange={(e) => !searchInitiated && setMessage(e.target.value)}
              placeholder={
                searchInitiated
                  ? "Search in progress... Please reload page to search again"
                  : "describe the developer you're looking for..."
              }
              autoFocus={!searchInitiated}
              rows={3}
              disabled={searchInitiated}
              className={`w-full p-6 border-2 border-gray-700 rounded-xl focus:outline-none transition-all duration-300 text-gray-700 placeholder-gray-400 text-lg resize-none ${
                searchInitiated
                  ? "opacity-50 cursor-not-allowed bg-gray-100"
                  : ""
              }`}
              style={{
                background: searchInitiated
                  ? "rgba(243, 244, 246, 0.8)"
                  : "linear-gradient(45deg, rgba(255, 107, 107, 0.15), rgba(78, 205, 196, 0.15), rgba(69, 183, 209, 0.15), rgba(150, 206, 180, 0.15), rgba(254, 202, 87, 0.15), rgba(255, 159, 243, 0.15), rgba(84, 160, 255, 0.15), rgba(95, 39, 205, 0.15), rgba(0, 210, 211, 0.15), rgba(255, 159, 67, 0.15))",
                backgroundSize: "400% 400%",
                animation: searchInitiated
                  ? "none"
                  : "iridescent-shift 20s ease-in-out infinite",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !searchInitiated) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
            />
            <div
              className={`absolute bottom-4 right-4 p-3 rounded-full transition-all duration-200 shadow-lg -mr-1 ${
                searchInitiated
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black cursor-pointer hover:bg-gray-800"
              }`}
              onClick={(e) => {
                e.preventDefault();
                if (!isLoading && message.trim() !== "" && !searchInitiated) {
                  handleSubmit(e as any);
                }
              }}
              style={{
                opacity:
                  isLoading || message.trim() === "" || searchInitiated
                    ? 0.5
                    : 1,
                pointerEvents:
                  isLoading || message.trim() === "" || searchInitiated
                    ? "none"
                    : "auto",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
              </svg>
            </div>
          </div>
        </form>

        <div className="max-w-4xl mx-auto -mt-7">
          <div className="flex flex-wrap justify-center gap-3">
            {examplePrompts.map((prompt, index) => (
              <div
                key={index}
                onClick={() => handleExampleClick(prompt)}
                className={`px-4 py-2 rounded-full text-black text-xs transition-colors duration-200 ${
                  searchInitiated
                    ? "bg-gray-300 cursor-not-allowed opacity-50"
                    : "bg-gray-200 cursor-pointer hover:bg-gray-300"
                }`}
              >
                {prompt}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
