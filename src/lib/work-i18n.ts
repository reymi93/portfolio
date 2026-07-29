/** Maps content collection work id to i18n key segment (work.{segment}.*). */
export function workI18nPrefix(id: string): string | undefined {
  if (id === 'swiftmoney' || id === 'ecostock') return id;
  if (id === 'join-market') return 'joinmarket';
  return undefined;
}

export function workSummaryKey(id: string): string | undefined {
  const prefix = workI18nPrefix(id);
  return prefix ? `work.${prefix}.summary` : undefined;
}
