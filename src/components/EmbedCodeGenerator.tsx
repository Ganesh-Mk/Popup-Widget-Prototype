import { useState } from "react";
import { Code, Copy, Check, Sparkles } from "lucide-react";
import type { ModalConfig } from "../types/config";

interface EmbedCodeGeneratorProps {
  config: ModalConfig;
}

function EmbedCodeGenerator({ config }: EmbedCodeGeneratorProps) {
  const [copied, setCopied] = useState<boolean>(false);

  // Generate SINGLE-LINE embed code (Google Analytics style)
  const generateEmbedCode = (): string => {
    const configString = JSON.stringify(config).replace(/"/g, "'");

    return `<script src="https://popup-widget-prototype.vercel.app/widget.js" data-config="${configString}" async></script>`;
  };

  const embedCode = generateEmbedCode();

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Code className="w-5 h-5" />
          Your Embed Code
        </h2>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-blue-900">Super Easy Integration!</p>
            <p className="text-sm text-blue-700 mt-1">
              Just copy and paste this <strong>single line</strong> before the
              closing{" "}
              <code className="bg-blue-100 px-1.5 py-0.5 rounded font-mono text-xs">
                &lt;/head&gt;
              </code>{" "}
              tag
            </p>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition"></div>
          <div className="relative">
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm leading-relaxed">
              <code>{embedCode}</code>
            </pre>
            <button
              onClick={copyToClipboard}
              className="absolute top-3 right-3 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition flex items-center gap-2 text-white text-sm font-medium shadow-lg hover:shadow-xl"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Code
                </>
              )}
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900">
            📝 Installation Steps:
          </h3>
          <ol className="space-y-2 text-sm text-gray-700">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                1
              </span>
              <span>Open your website's HTML file</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                2
              </span>
              <span>
                Find the{" "}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-xs">
                  &lt;/head&gt;
                </code>{" "}
                closing tag
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                3
              </span>
              <span>
                Paste the code <strong>before</strong> the closing tag
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold text-xs">
                ✓
              </span>
              <span className="font-medium text-green-700">
                Done! Your popup is live 🎉
              </span>
            </li>
          </ol>
        </div>

        {/* Example */}
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-2">Example:</p>
          <pre className="bg-white p-3 rounded border border-gray-300 text-xs overflow-x-auto">
            <code className="text-gray-800">{`<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
  
  ${embedCode}
</head>
<body>
  <!-- Your content -->
</body>
</html>`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export default EmbedCodeGenerator;
