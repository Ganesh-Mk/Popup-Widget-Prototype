import { useState } from "react";
import ModalBuilder from "./components/ModalBuilder";
import ModalPreview from "./components/ModalPreview";
import EmbedCodeGenerator from "./components/EmbedCodeGenerator";
import type { ModalConfig } from "./types/config";

function App() {
  const [modalConfig, setModalConfig] = useState<ModalConfig>(() => {
    const generateId = () => {
      return "widget_" + Math.random().toString(36).substring(2, 11);
    };

    return {
      widgetId: generateId(),
      title: "Welcome! 👋",
      message:
        "Thanks for visiting our website. Subscribe to get the latest updates!",
      buttonText: "Get Started",
      position: "center",
      displayDelay: 2000,
      displayFrequency: "once",
      targetPages: "all",
      specificUrl: "",
      backgroundColor: "#ffffff",
      textColor: "#1a202c",
      buttonColor: "#3b82f6",
    };
  });

  const [showPreview, setShowPreview] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Configuration */}
          <div className="space-y-6">
            <ModalBuilder config={modalConfig} setConfig={setModalConfig} />
            <EmbedCodeGenerator config={modalConfig} />
          </div>

          {/* Right Column - Preview */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      Live Preview
                    </h2>
                    <p className="text-indigo-100 text-sm mt-1">
                      See your changes in real-time
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPreview(true)}
                    className="px-5 py-2.5 bg-white text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Show Popup
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 min-h-[300px] bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden flex items-center justify-center">
                  <div
                    className="relative rounded-lg shadow-2xl max-w-md w-full mx-4 animate-fadeIn"
                    style={{
                      backgroundColor: modalConfig.backgroundColor,
                      color: modalConfig.textColor,
                    }}
                  >
                    {/* Modal Content */}
                    <div className="p-8">
                      <h3 className="text-2xl font-bold mb-4">
                        {modalConfig.title}
                      </h3>
                      <p className="mb-6 whitespace-pre-wrap">
                        {modalConfig.message}
                      </p>
                      <button
                        className="px-6 py-2 rounded-md font-medium text-white hover:opacity-90 transition"
                        style={{ backgroundColor: modalConfig.buttonColor }}
                      >
                        {modalConfig.buttonText}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <ModalPreview
                config={modalConfig}
                isOpen={showPreview}
                onClose={() => setShowPreview(false)}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
