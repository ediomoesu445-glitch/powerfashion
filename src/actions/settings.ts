"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";
import { SETTING_FIELDS } from "@/lib/settings";

export interface SettingsState {
  ok?: boolean;
}

export async function updateSettings(
  _prev: SettingsState,
  fd: FormData,
): Promise<SettingsState> {
  await requireUser();
  for (const f of SETTING_FIELDS) {
    const value = String(fd.get(f.key) ?? "");
    await prisma.setting.upsert({
      where: { key: f.key },
      update: { value },
      create: { key: f.key, value },
    });
  }
  // Settings are read in the root layout, so refresh the whole tree.
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  return { ok: true };
}
