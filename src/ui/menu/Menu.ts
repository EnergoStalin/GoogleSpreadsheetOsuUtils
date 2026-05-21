/**
 * Google callback
 */
function onOpen() {
  const UI = SpreadsheetApp.getUi();
  UI.createAddonMenu()
    .addSubMenu(
      UI.createMenu('osu!API Management')
        .addItem('Client Credentials', 'showClientCredentialsPrompt')
        .addSubMenu(
          renderGameModeMenu(
            'Global Game Mode',
            'Global',
            Config.getGameModeGlobal,
          ),
        )
        .addSubMenu(
          renderGameModeMenu(
            'Selected Sheet Game Mode',
            'Scoped',
            Config.getGameModeScoped,
          ),
        )
        .addItem('Remove client credentials', 'removeClientCredentialsPrompt'),
    )
    .addSubMenu(
      UI.createMenu('Cache')
        .addItem('Expiry time', 'setCacheExpiryTime')
        .addItem('Use cache?', 'setEnableCache')
        .addItem('Ignore cached?', 'setIgnoreCached'),
    )
    .addToUi();
}

function renderGameModeMenu(
  title: string,
  suffix: string,
  getter: () => string | null,
) {
  const UI = SpreadsheetApp.getUi();
  const menu = UI.createMenu(title);
  const modes = ['STD', 'Taiko', 'CTB', 'Mania'];

  const selectedMode = Number.parseInt(getter() ?? '0', 10);

  const len = modes.length;
  for (let i = 0; i < len; i++) {
    let mode = modes[i];
    const handler = `set${mode}Mode${suffix}`;
    if (i === selectedMode) mode = `${mode} *`;

    menu.addItem(mode, handler);
  }

  return menu;
}

function setSTDModeGlobal() {
  Config.setGameModeGlobal(Ruleset.osu);
}
function setTaikoModeGlobal() {
  Config.setGameModeGlobal(Ruleset.taiko);
}
function setCTBModeGlobal() {
  Config.setGameModeGlobal(Ruleset.ctb);
}
function setManiaModeGlobal() {
  Config.setGameModeGlobal(Ruleset.mania);
}

function setSTDModeScoped() {
  Config.setGameModeScoped(Ruleset.osu);
}
function setTaikoModeScoped() {
  Config.setGameModeScoped(Ruleset.taiko);
}
function setCTBModeScoped() {
  Config.setGameModeScoped(Ruleset.ctb);
}
function setManiaModeScoped() {
  Config.setGameModeScoped(Ruleset.mania);
}

/**
 * Prompt & check & save api key from storage
 */
function showClientCredentialsPrompt() {
  const UI = SpreadsheetApp.getUi();

  if (Config.getClientCredentials() != null)
    if (
      UI.alert(
        'Client credentials already exists, do you want to overwrite it?',
        UI.ButtonSet.YES_NO,
      ) === UI.Button.NO
    )
      return;

  const title = "APIv2 key id (create oauth application in https://osu.ppy.sh/home/account/edit if you don't have it already)";

  const key_id_prompt = UI.prompt(title, 'id', UI.ButtonSet.OK_CANCEL);
  if (key_id_prompt.getSelectedButton() !== UI.Button.OK) return;

  const key_secret_prompt = UI.prompt(title, 'key', UI.ButtonSet.OK_CANCEL);
  if (key_secret_prompt.getSelectedButton() !== UI.Button.OK) return;

  const id = key_id_prompt.getResponseText();
  const secret = key_secret_prompt.getResponseText();

  try {
    Auth.getTokenFromClientCredentials({ id, secret });
    Config.setClientCredentials({ id, secret });
    UI.alert(
      'Your credentials is correct!',
    );
  } catch(ex) {
    Logger.log(ex);
    UI.alert(
      'Incorrect credentials! Check and try again!',
    );
  }
}

/**
 * Prompt & removing api key from storage
 */
function removeClientCredentialsPrompt() {
  const UI = SpreadsheetApp.getUi();

  if (
    UI.alert(
      'Are you sure you want to remove the your client credentials?',
      UI.ButtonSet.YES_NO,
    ) === UI.Button.NO
  )
    return;

  Config.setClientCredentials(undefined);
  UI.alert('Client credentials has been removed successfully.');
}

function setCacheExpiryTime() {
  const UI = SpreadsheetApp.getUi();
  const res = UI.prompt(
    'Cache expiry time',
    `Expiry time in secpnds. Current value: ${Config.getCacheTime()}`,
    UI.ButtonSet.OK_CANCEL,
  );

  // If cancelled return
  if (res.getSelectedButton() !== UI.Button.OK) return;
  Config.setCacheTime(res.getResponseText());

  Logger.log(`Cache time set to ${Config.getCacheTime()}`);
}

function setEnableCache() {
  Config.setCachingEnabled(
    booleanPrompt(
      'Enable cache? Enable or disable using of cache overall between api and script.',
    ),
  );
  Logger.log(`Cache set to ${Config.isCachingEnabled()}`);
}

function setIgnoreCached() {
  Config.setIgnoreCached(
    booleanPrompt(
      'Ignore cached? Ignores any existing entries overriding with new fetched values.',
    ),
  );
  Logger.log(`Ignore cached set to ${Config.shouldIgnoreCached()}`);
}

function booleanPrompt(text: string) {
  const UI = SpreadsheetApp.getUi();
  const res = UI.alert(text, UI.ButtonSet.YES_NO);

  return res === UI.Button.YES;
}
