"use client";
import React, { useState } from "react";
import { Messages } from "../[projectId]/page";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

type Props = {
  messages: Messages[];
  onSend: (input: string) => void | Promise<void>;
  loading?: boolean;
};
const ChatSection = ({ messages, onSend, loading = false }: Props) => {
  const [Input, setInput] = useState<string>("");
  const handleSend = () => {
    if (!Input?.trim() || loading) return;
    onSend(Input);
    setInput("");
  };
  return (
    <div className="w-96 shadow h-[87vh] p-4 flex flex-col">
      {/* Message sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col">
        {messages?.length === 0 ? (
          <p className="text-gray-400 text-center">No Messages Yet</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-2 rounded-lg max-w-[80%] ${
                  msg.role === "user"
                    ? "bg-gray-100 text-black"
                    : "bg-gray-300 text-black"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}
      </div>
      {/* Footer Input  */}
      <div className="p-3 border-t flex items-center gap-2">
        <textarea
          className="flex-1 resize-none border rounded-lg px-3 py-2 focus:outline-none focus:ring-2"
          placeholder="Describe your webiste ideas...."
          value={Input}
          onChange={(event) => setInput(event.target.value)}
        />
        <Button onClick={handleSend} disabled={!Input.trim() || loading}>
          <ArrowUp />
        </Button>
      </div>
    </div>
  );
};

export default ChatSection;
