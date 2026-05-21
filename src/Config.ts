enum Ruleset {
  osu = 'osu',
  taiko = 'taiko',
  ctb = 'fruits',
  mania = 'mania',
}

namespace Config {
  const properties = PropertiesService.getDocumentProperties();
  export const baseUrl = 'https://osu.ppy.sh/api/v2';

  export function getClientCredentials(): ClientCredentials | null {
    const prop = properties.getProperty('APIv2');
    if (!prop) return null;

    return JSON.parse(prop);
  }
  export function setClientCredentials(credentials: ClientCredentials | undefined): void {
    setPropertyOrDeleteIfNull('APIv2', JSON.stringify(credentials));
  }
  export function getGameModeGlobal(): string | null {
    return properties.getProperty('gameMode');
  }
  export function getGameModeScoped(): string | null {
    const id = SpreadsheetApp.getActiveSheet().getSheetId();
    return properties.getProperty(`gameMode/${id}`);
  }
  export function getGameMode(): string | null {
    return getGameModeScoped() ?? getGameModeGlobal();
  }
  export function setGameModeGlobal(value: Ruleset): void {
    setPropertyOrDeleteIfNull('gameMode', value);
  }
  export function setGameModeScoped(value: Ruleset): void {
    const id = SpreadsheetApp.getActiveSheet().getSheetId();
    setPropertyOrDeleteIfNull(`gameMode/${id}`, value);
  }

  export function getCacheTime(): string {
    return properties.getProperty('cacheTime') ?? '1800';
  }
  export function setCacheTime(value: string): void {
    setPropertyOrDeleteIfNull('cacheTime', value);
  }

  export function isCachingEnabled(): boolean {
    return (properties.getProperty('enableCaching') ?? '0') === '1';
  }
  export function setCachingEnabled(value: boolean): void {
    setPropertyOrDeleteIfNull('enableCaching', value ? '1' : '0');
  }

  export function shouldIgnoreCached(): boolean {
    return (properties.getProperty('ignoreCached') ?? '0') === '1';
  }
  export function setIgnoreCached(value: boolean): void {
    setPropertyOrDeleteIfNull('ignoreCached', value ? '1' : '0');
  }

  export function setPropertyOrDeleteIfNull(
    key: string,
    val: string,
    check: (v: string) => boolean = ((v) => !!v)
  ): void {
    if (check(val)) {
      properties.setProperty(key, val);
    } else {
      properties.deleteProperty(key);
    }
  }
}
