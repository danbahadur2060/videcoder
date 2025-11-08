"use client";

import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

import {
  ArrowUp,
  HomeIcon,
  ImagePlus,
  KeyIcon,
  LayoutDashboard,
  LoaderIcon,
  StarsIcon,
  UserCogIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function HeroPage() {
  const [userInput, setUserInput] = useState("");
  const { user } = useUser();
  const router = useRouter();
  const [Loading, setLoading] = useState(false);

  const CreateNewProject = async () => {
    setLoading(true);
    const projectId = uuidv4();
    const frameId = generateRandomFrameNumber();
    const messages = [
      {
        role: "user",
        content: userInput,
      },
    ];
    try {
      const result = await axios.post("/api/projects", {
        projectId: projectId,
        frameId: frameId,
        message: messages,
      });
      console.log(result.data);
      toast.success("Project created successfully!");
      router.push(`/playground/${projectId}?frameId=${frameId}`);
      setLoading(false);
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
      setLoading(false);
    }
  };
  const suggestions = [
    {
      label: "Analytics Dashboard",
      prompt:
        "Design a responsive analytics dashboard to track users and reviews.",
      icon: LayoutDashboard,
    },
    {
      label: "Sign Up Form",
      prompt: "Create a modern sign-up form with email and password fields.",
      icon: KeyIcon,
    },
    {
      label: "Hero Section",
      prompt: "Build a sleek landing page hero section with headline & CTA.",
      icon: HomeIcon,
    },
    {
      label: "Profile Card",
      prompt: "Design a clean user profile card with avatar and details.",
      icon: UserCogIcon,
    },
  ];

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6 text-center">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full animate-grid bg-grid-pattern" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        {/* Headline */}
        <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
          What will you design today?
        </h1>

        {/* Subtext */}
        <p className="mt-4 max-w-2xl text-lg text-gray-600 sm:text-xl">
          Describe your vision and let{" "}
          <span className="font-semibold text-gray-800">AI</span> instantly
          generate responsive, production-ready designs. Edit, explore, and
          export your code with ease.
        </p>

        {/* Input Card */}
        <div className="mt-8 w-full max-w-2xl rounded-2xl border border-gray-200 bg-white/90 shadow-lg backdrop-blur-md transition hover:shadow-xl">
          <textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="✨ Describe your idea (e.g. Create a SaaS landing page with a pricing section)"
            className="w-full h-28 px-5 py-4 text-base resize-none border-0 focus:ring-0 focus:outline-none rounded-t-2xl bg-transparent"
          />
          <div className="flex items-center justify-between border-t bg-gray-50 px-4 py-3">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-gray-100"
            >
              <ImagePlus size={20} />
            </Button>
            {!user ? (
              <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
                <Button
                  disabled={!userInput}
                  className="rounded px-6 shadow-md hover:shadow-lg hover:scale-105 transition"
                >
                  <StarsIcon fill="gold" /> Generate <ArrowUp size={18} />
                </Button>
              </SignInButton>
            ) : (
              <Button
                disabled={!userInput || Loading}
                onClick={CreateNewProject}
                className="rounded px-6 shadow-md hover:shadow-lg hover:scale-105 transition"
              >
                <StarsIcon fill="gold" /> Generate{" "}
                {Loading ? (
                  <LoaderIcon className="animate-spin" />
                ) : (
                  <ArrowUp size={18} />
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 max-w-3xl">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setUserInput(suggestion.prompt)}
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:scale-105 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <suggestion.icon size={16} />
              {suggestion.label}
            </button>
          ))}
        </div>

        {/* Footer Tip */}
        <p className="mt-10 text-sm text-gray-400">
          💡 Try prompts like{" "}
          <span className="italic text-gray-500">
            “Design a portfolio with hero, projects, and contact form”
          </span>
        </p>
      </div>
    </main>
  );
}

const generateRandomFrameNumber = () => {
  const num = Math.floor(Math.random() * 100000);
  return num;
};
