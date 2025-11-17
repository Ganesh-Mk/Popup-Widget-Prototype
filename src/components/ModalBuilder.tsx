import { Settings, Clock, Target, Palette, MessageSquare } from "lucide-react";
import type { ModalConfig } from "../types/config";

interface ModalBuilderProps {
  config: ModalConfig;
  setConfig: React.Dispatch<React.SetStateAction<ModalConfig>>;
}

function ModalBuilder({ config, setConfig }: ModalBuilderProps) {
  const updateConfig = <K extends keyof ModalConfig>(
    key: K,
    value: ModalConfig[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Configure Your Popup
        </h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Content Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-gray-700 font-semibold">
            <MessageSquare className="w-5 h-5 text-indigo-600" />
            <h3>Content</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modal Title
            </label>
            <input
              type="text"
              value={config.title}
              onChange={(e) => updateConfig("title", e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              placeholder="Enter modal title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              value={config.message}
              onChange={(e) => updateConfig("message", e.target.value)}
              rows={4}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
              placeholder="Enter your message"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Button Text
            </label>
            <input
              type="text"
              value={config.buttonText}
              onChange={(e) => updateConfig("buttonText", e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              placeholder="Enter button text"
            />
          </div>
        </div>

        {/* Targeting Rules Section */}
        <div className="space-y-4 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-2 text-gray-700 font-semibold">
            <Target className="w-5 h-5 text-indigo-600" />
            <h3>Targeting Rules</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modal Position
            </label>
            <select
              value={config.position}
              onChange={(e) =>
                updateConfig(
                  "position",
                  e.target.value as ModalConfig["position"]
                )
              }
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
            >
              <option value="center">Center</option>
              <option value="top">Top</option>
              <option value="bottom">Bottom</option>
              <option value="bottom-right">Bottom Right</option>
            </select>
          </div>

          <div>
            <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              Display Delay (seconds)
            </label>
            <input
              type="number"
              value={config.displayDelay / 1000}
              onChange={(e) =>
                updateConfig("displayDelay", Number(e.target.value) * 1000)
              }
              min={0}
              step={0.5}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Display Frequency
            </label>
            <select
              value={config.displayFrequency}
              onChange={(e) =>
                updateConfig(
                  "displayFrequency",
                  e.target.value as ModalConfig["displayFrequency"]
                )
              }
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
            >
              <option value="once">Once per session</option>
              <option value="everytime">Every time</option>
              <option value="daily">Once per day</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Pages
            </label>
            <select
              value={config.targetPages}
              onChange={(e) =>
                updateConfig(
                  "targetPages",
                  e.target.value as ModalConfig["targetPages"]
                )
              }
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
            >
              <option value="all">All Pages</option>
              <option value="specific">Specific URL</option>
            </select>
          </div>

          {config.targetPages === "specific" && (
            <div className="animate-fadeIn">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specific URL Path
              </label>
              <input
                type="text"
                value={config.specificUrl}
                onChange={(e) => updateConfig("specificUrl", e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="/about, /contact"
              />
            </div>
          )}
        </div>

        {/* Styling Section */}
        <div className="space-y-4 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-2 text-gray-700 font-semibold">
            <Palette className="w-5 h-5 text-indigo-600" />
            <h3>Styling</h3>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background
              </label>
              <div className="relative">
                <input
                  type="color"
                  value={config.backgroundColor}
                  onChange={(e) =>
                    updateConfig("backgroundColor", e.target.value)
                  }
                  className="w-full h-12 rounded-lg cursor-pointer border-2 border-gray-200"
                />
                <div className="text-xs text-gray-500 mt-1 text-center font-mono">
                  {config.backgroundColor}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Color
              </label>
              <div className="relative">
                <input
                  type="color"
                  value={config.textColor}
                  onChange={(e) => updateConfig("textColor", e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer border-2 border-gray-200"
                />
                <div className="text-xs text-gray-500 mt-1 text-center font-mono">
                  {config.textColor}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Color
              </label>
              <div className="relative">
                <input
                  type="color"
                  value={config.buttonColor}
                  onChange={(e) => updateConfig("buttonColor", e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer border-2 border-gray-200"
                />
                <div className="text-xs text-gray-500 mt-1 text-center font-mono">
                  {config.buttonColor}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModalBuilder;
