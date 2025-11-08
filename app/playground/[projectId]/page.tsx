"use client";
import React, { useEffect, useState } from "react";
import PlaygroundHeader from "../_components/PlaygroundHeader";
import ChatSection from "../_components/ChatSection";
import WebsiteDesign from "../_components/WebsiteDesign";
import Setting from "../_components/Setting";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";

export type Messages = {
  role: string;
  content: string;
};

export type Frame = {
  projectId: string;
  designCode: string;
  frameId: string;
  chatMessages: Messages[];
};

const Prompt = `userInput: {userInput}
Instructions:

1. If the user input is explicitly asking to generate
code, design, or HTML/CSS/JS output (e.g., "Create a
landing page", "Build a dashboard", "Generate HTML
Tailwind CSS code"), then:

- Generate a complete HTML Tailwind CSS code using
Flowbite UI components.
Use a modern design with ** blue as the primary
color theme **.
- Only include the <body> content (do not add <head>
or <title>).
- Make it fully responsive for all screen sizes.
- All primary components must match the theme color.
- Add proper padding and margin for each element.
- Components should be independent; do not connect
them.
- Use placeholders for all images:
Light mode:
https://community.softr.io/uploads/db9110/original/2X/7
/74e6e7e382d0ff5d7773ca9a87e6f6f8817a68a6.jpeg
Dark mode: https://www.cibaky.com/wp-
content/uploads/2015/12/placeholder-3.jpg
- Add alt tag describing the image prompt.
- Use the following libraries/components where
appropriate:
- FontAwesome icons (fa fa-)
- Flowbite UI components: buttons, modals,
forms, tables, tabs, alerts, cards, dialogs, dropdowns,
accordions, etc.
- Chart.js for charts & graphs
- Swiper.js for sliders/carousels
- Tippy.js for tooltips & popovers
- Include interactive components like modals,
dropdowns, and accordions.
Ensure proper spacing, alignment, hierarchy, and
theme consistency.
Ensure charts are visually appealing and match the
theme color.
Header menu options should be spread out and not
connected.
Do not include broken links.
Do not add any extra text before or after the HTML
code.

2. If the user input is ** general text or greetings **
(e.g., "Hi", "Hello", "How are you?") ** or does not
explicitly ask to generate code ** , then:

- Respond with a simple, friendly text message
instead of generating any code.

Example:

- User: "Hi" > Response: "Hello! How can I help you
today?"
- User: "Build a responsive landing page with Tailwind
CSS" > Response: [Generate full HTML code as per
instructions above]`;

const Playground: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const params = useSearchParams();
  const frameId = params.get("frameId");

  const [frameDetails, setFrameDetails] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Messages[]>([]); // initialize to empty array
  const [generateCode, setGenerateCode] = useState<string>("");

  // load frame when frameId/projectId are available
  useEffect(() => {
    if (!frameId || !projectId) return;
    getFrameDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameId, projectId]);

  const getFrameDetails = async () => {
    try {
      const safeProjectId = Array.isArray(projectId) ? projectId[0] : projectId;
      const result = await axios.get(
        `/api/frames?frameId=${encodeURIComponent(
          frameId!
        )}&projectId=${encodeURIComponent(safeProjectId!)}`
      );
      setFrameDetails(result.data);
    } catch (err) {
      console.error("Failed to fetch frame details:", err);
      setFrameDetails(null);
    }
  };

  const SendMessage = async (userInput: string) => {
    // defensive: don't send empty messages
    if (!userInput || userInput.trim() === "") return;

    setLoading(true);
    // Append user message safely
    setMessages((prev = []) => [...prev, { role: "user", content: userInput }]);

    setGenerateCode(""); // reset any previous generated code
    let aiResponse = "";
    let codeBuffer = "";
    let isCode = false;

    try {
      const res = await fetch("/api/ai-model", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            { role: "user", content: Prompt.replace("{userInput}", userInput) },
          ],
        }),
      });

      if (!res.ok) {
        // try to parse json error
        let errText = await res.text();
        console.error("API responded with non-OK status:", res.status, errText);
        setMessages((prev = []) => [
          ...prev,
          { role: "assistant", content: `API error: ${res.status} ${errText}` },
        ]);
        setLoading(false);
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) {
        console.error("ReadableStream not supported or empty body");
        setMessages((prev = []) => [
          ...prev,
          {
            role: "assistant",
            content: "No streaming body available from the API.",
          },
        ]);
        setLoading(false);
        return;
      }

      const decoder = new TextDecoder();
      // read chunks and accumulate
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        aiResponse += chunk;

        // If code fence appears in the stream, start collecting code into codeBuffer
        if (!isCode && aiResponse.includes("```html")) {
          isCode = true;
          const idx = aiResponse.indexOf("```html") + "```html".length;
          const after = aiResponse.slice(idx);
          // If there is a trailing newline after the fence, remove it
          const initial = after.startsWith("\n") ? after.slice(1) : after;
          codeBuffer += initial;
          setGenerateCode((prev) => prev + initial);
        } else if (isCode) {
          // append subsequent streaming chunks to code buffer and update UI
          codeBuffer += chunk;
          setGenerateCode((prev) => prev + chunk);
        }
      }

      // stream finished, finalize messages
      if (isCode) {
        // code was generated — push a short assistant message and keep code in generateCode state
        setMessages((prev = []) => [
          ...prev,
          {
            role: "assistant",
            content: "Code generated — check the code pane.",
          },
        ]);
      } else {
        // plain text assistant reply
        const cleaned = aiResponse.trim();
        setMessages((prev = []) => [
          ...prev,
          { role: "assistant", content: cleaned },
        ]);
      }
    } catch (err) {
      console.error("Error while streaming response:", err);
      setMessages((prev = []) => [
        ...prev,
        {
          role: "assistant",
          content: "An error occurred while receiving the response.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // debug-only: show latest code in console (you can remove)
    if (generateCode)
      console.log("Generated code (partial):", generateCode.slice(0, 200));
  }, [generateCode]);

  return (
    <div>
      <PlaygroundHeader />
      <div className="flex">
        <ChatSection
          messages={messages}
          onSend={(input: string) => SendMessage(input)}
          loading={loading}
        />
        <WebsiteDesign generatedCode={generateCode} />
        <Setting />
      </div>
    </div>
  );
};

export default Playground;
