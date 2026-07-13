import { useState } from "react";
import toast from "react-hot-toast";
import { Moon, Ruler, Bell, Globe } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { updateSettings } from "../services/profileService.js";
import Spinner from "../components/ui/Spinner.jsx";

export default function Settings() {
  const { user, updateUserLocal } = useAuth();
  const [settings, setSettings] = useState(
    user?.settings || { theme: "dark", units: "metric", notifications: true, language: "en" }
  );
  const [saving, setSaving] = useState(false);

  const save = async (next) => {
    setSaving(true);
    try {
      const res = await updateSettings(next);
      setSettings(res.settings);
      updateUserLocal({ settings: res.settings });
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Settings</h1>
        <p className="text-text-secondary text-sm mt-1">Customize your app experience.</p>
      </div>

      <div className="card divide-y divide-border">
        <SettingRow
          icon={Moon}
          title="Theme"
          description="This app is optimized for dark mode."
        >
          <select
            value={settings.theme}
            onChange={(e) => save({ theme: e.target.value })}
            className="input !w-36 !py-2 text-sm"
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </SettingRow>

        <SettingRow icon={Ruler} title="Units" description="Weight and height measurement system.">
          <select
            value={settings.units}
            onChange={(e) => save({ units: e.target.value })}
            className="input !w-36 !py-2 text-sm"
          >
            <option value="metric">Metric (kg/cm)</option>
            <option value="imperial">Imperial (lb/in)</option>
          </select>
        </SettingRow>

        <SettingRow icon={Bell} title="Notifications" description="Workout reminders and streak alerts.">
          <button
            onClick={() => save({ notifications: !settings.notifications })}
            className={`w-12 h-7 rounded-full transition-colors relative ${
              settings.notifications ? "bg-accent-cyan" : "bg-bg-elevated border border-border"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-bg transition-transform ${
                settings.notifications ? "translate-x-6 bg-bg" : "translate-x-1 bg-text-muted"
              }`}
            />
          </button>
        </SettingRow>

        <SettingRow icon={Globe} title="Language" description="Interface display language.">
          <select
            value={settings.language}
            onChange={(e) => save({ language: e.target.value })}
            className="input !w-36 !py-2 text-sm"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="hi">हिन्दी</option>
            <option value="fr">Français</option>
          </select>
        </SettingRow>
      </div>

      {saving && (
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Spinner size={14} /> Saving...
        </div>
      )}
    </div>
  );
}

function SettingRow({ icon: Icon, title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 p-5">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="h-10 w-10 rounded-xl bg-bg-elevated border border-border flex items-center justify-center text-accent-cyan shrink-0">
          <Icon size={17} />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-text-primary text-sm">{title}</p>
          <p className="text-xs text-text-secondary">{description}</p>
        </div>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
