import { getSettings, flattenSettings, SETTING_FIELDS } from "@/lib/settings";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsAdmin() {
  const settings = await getSettings();
  const values = flattenSettings(settings);

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Site Settings</h1>
      <p className="mt-1 text-sm text-muted">
        These details power your contact info and every WhatsApp link across the
        store.
      </p>
      <div className="mt-8">
        <SettingsForm fields={SETTING_FIELDS} values={values} />
      </div>
    </div>
  );
}
