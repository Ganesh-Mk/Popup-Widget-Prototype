import { useState } from "react";
import ModalBuilder from "./components/ModalBuilder";
import ModalPreview from "./components/ModalPreview";
import EmbedCodeGenerator from "./components/EmbedCodeGenerator";
import type { ModalConfig } from "./types/config";

function App() {
  const [modalConfig, setModalConfig] = useState<ModalConfig>({
    title: "Welcome!",
    message: "This is your custom popup message",
    buttonText: "Got it!",
    position: "center",
    displayDelay: 2000,
    displayFrequency: "once",
    targetPages: "all",
    specificUrl: "",
    backgroundColor: "#ffffff",
    textColor: "#000000",
    buttonColor: "#3b82f6",
  });

  const [showPreview, setShowPreview] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Popup Widget Builder
          </h1>
          <p className="text-gray-600 mt-2">
            Create and embed custom popups on your website
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Configuration */}
          <div>
            <ModalBuilder config={modalConfig} setConfig={setModalConfig} />
            <div className="mt-6">
              <EmbedCodeGenerator config={modalConfig} />
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Live Preview</h2>
                <button
                  onClick={() => setShowPreview(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Show Modal
                </button>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[400px] bg-gray-50 relative overflow-hidden">
                <p className="text-gray-400 text-center">
                  Preview of your website
                </p>
                <ModalPreview
                  config={modalConfig}
                  isOpen={showPreview}
                  onClose={() => setShowPreview(false)}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
