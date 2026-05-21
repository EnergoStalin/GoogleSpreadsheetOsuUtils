namespace Store {
  const properties = PropertiesService.getDocumentProperties();
  export function getApiKey(): string {
    const lock = getDocumentLock();
    try {
      lock.tryLock(300000);
      return _getApiKey();
    } finally {
      lock.releaseLock();
    }
  }
  function _getApiKey(): string {
    const key = properties.getProperty('APIkey');
    if (key) {
      const t = JSON.parse(key);
      if (!Auth.isExpired(t)) return t.access_token;
    }

    const credentials = Config.getClientCredentials();
    if (!credentials) throw Error('Please set client credentials in settings');
    const apikey = Auth.getTokenFromClientCredentials(credentials);

    Store.setApiKey(apikey);

    return apikey.access_token;
  }
  export function setApiKey(value: ApiKey | undefined): void {
    Config.setPropertyOrDeleteIfNull('APIkey', JSON.stringify(value));
  }
}
