import { useState } from "react";
import { Code, Copy, Check } from "lucide-react";
import type { ModalConfig } from "../types/config";

interface EmbedCodeGeneratorProps {
  config: ModalConfig;
}

function EmbedCodeGenerator({ config }: EmbedCodeGeneratorProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const generateEmbedCode = (): string => {
    const configString = JSON.stringify(config);

    return `<!-- Popup Widget - Add this before closing </body> tag -->
<div id="popup-widget-root"></div>
<script>
  window.POPUP_CONFIG = ${configString};
</script>
<script src="http://localhost:5173/widget.js"></script>`;
  };

  const embedCode = generateEmbedCode();

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
        <Code className="w-5 h-5" />
        Embed Code
      </h2>

      <p className="text-sm text-gray-600 mb-4">
        Copy and paste this code before the closing{" "}
        <code className="bg-gray-100 px-1 rounded">&lt;/body&gt;</code> tag of
        your website
      </p>

      <div className="relative">
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-md overflow-x-auto text-sm">
          <code>{embedCode}</code>
        </pre>
        <button
          onClick={copyToClipboard}
          className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition flex items-center gap-2 text-white text-sm"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy
            </>
          )}
        </button>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Replace{" "}
          <code className="bg-blue-100 px-1 rounded">
            http://localhost:5173/widget.js
          </code>{" "}
          with your production widget URL after deployment
        </p>
      </div>
    </div>
  );
}

export default EmbedCodeGenerator;
