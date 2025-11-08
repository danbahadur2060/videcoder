import { Button } from "@/components/ui/button";
import { SaveIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

const PlaygroundHeader = () => {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <Image src="/small-logo.svg" alt="logo" width={30} height={30} />
      <Button className="cursor-pointer" variant={"outline"}>
        <SaveIcon /> Save
      </Button>
    </div>
  );
};

export default PlaygroundHeader;
