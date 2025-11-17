import { Settings, Clock, Target } from "lucide-react";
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
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <Settings className="w-5 h-5" />
        Modal Configuration
      </h2>

      {/* Content Section */}
      <div className="space-y-4">
        <h3 className="font-medium text-gray-700">Content</h3>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Modal Title
          </label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => updateConfig("title", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter button text"
          />
        </div>
      </div>

      {/* Targeting Rules Section */}
      <div className="space-y-4 pt-4 border-t">
        <h3 className="font-medium text-gray-700 flex items-center gap-2">
          <Target className="w-4 h-4" />
          Targeting Rules
        </h3>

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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="center">Center</option>
            <option value="top">Top</option>
            <option value="bottom">Bottom</option>
            <option value="bottom-right">Bottom Right</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Pages</option>
            <option value="specific">Specific URL</option>
          </select>
        </div>

        {config.targetPages === "specific" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Specific URL Path
            </label>
            <input
              type="text"
              value={config.specificUrl}
              onChange={(e) => updateConfig("specificUrl", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="/about, /contact"
            />
          </div>
        )}
      </div>

      {/* Styling Section */}
      <div className="space-y-4 pt-4 border-t">
        <h3 className="font-medium text-gray-700">Styling</h3>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Background
            </label>
            <input
              type="color"
              value={config.backgroundColor}
              onChange={(e) => updateConfig("backgroundColor", e.target.value)}
              className="w-full h-10 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Text Color
            </label>
            <input
              type="color"
              value={config.textColor}
              onChange={(e) => updateConfig("textColor", e.target.value)}
              className="w-full h-10 rounded cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Button Color
            </label>
            <input
              type="color"
              value={config.buttonColor}
              onChange={(e) => updateConfig("buttonColor", e.target.value)}
              className="w-full h-10 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModalBuilder;
