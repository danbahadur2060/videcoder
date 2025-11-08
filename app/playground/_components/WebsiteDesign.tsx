import React from "react";

type Props = {
  generatedCode?: string;
};

const WebsiteDesign = ({ generatedCode = "" }: Props) => {
  return (
    <div className="p-5 flex-1">
      <div className="w-full h-[87vh] overflow-auto border rounded-lg p-4 bg-white">
        {generatedCode ? (
          <div dangerouslySetInnerHTML={{ __html: generatedCode }} />
        ) : (
          <p className="text-gray-400">No code generated yet.</p>
        )}
      </div>
    </div>
  );
};

export default WebsiteDesign;
