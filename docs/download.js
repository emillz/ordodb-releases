// Points the download buttons straight at the newest files.
// Asks GitHub for the latest release; if that fails, every button simply
// keeps its link to the Releases page, so nothing breaks.

const RELEASE_API = 'https://api.github.com/repos/emillz/ordodb-releases/releases/latest';

// Which download card each file belongs to, found by the file name's ending
const FILE_ENDINGS = [
  { cardId: 'dl-mac', ending: '-mac-universal.dmg' },
  { cardId: 'dl-windows', ending: '-windows-setup.exe' },
  { cardId: 'dl-appimage', ending: '.AppImage' },
  { cardId: 'dl-deb', ending: '.deb' }
];

// Guesses the visitor's system: 'dl-mac', 'dl-windows', 'dl-appimage' or ''
function visitorCardId() {
  const platform = (navigator.userAgent + ' ' + (navigator.platform || '')).toLowerCase();
  if (platform.indexOf('mac') !== -1) {
    return 'dl-mac';
  }
  if (platform.indexOf('win') !== -1) {
    return 'dl-windows';
  }
  if (platform.indexOf('linux') !== -1 && platform.indexOf('android') === -1) {
    return 'dl-appimage';
  }
  return '';
}

// A friendly name for the visitor's system, for the main button
function systemName(cardId) {
  if (cardId === 'dl-mac') {
    return 'Mac';
  }
  if (cardId === 'dl-windows') {
    return 'Windows';
  }
  if (cardId === 'dl-appimage') {
    return 'Linux';
  }
  return '';
}

async function setUpDownloads() {
  const yourCardId = visitorCardId();
  const mainButton = document.querySelector('.download-main');

  // Highlight the card for this visitor's system
  if (yourCardId !== '') {
    document.getElementById(yourCardId).classList.add('yours');
    mainButton.textContent = 'Download for ' + systemName(yourCardId);
  }

  // Ask GitHub for the newest release
  let release = null;
  try {
    const response = await fetch(RELEASE_API);
    if (!response.ok) {
      return;
    }
    release = await response.json();
  } catch (error) {
    // Offline or rate-limited: the Releases page links stay
    return;
  }

  // Point each card at its file
  const assets = release.assets || [];
  for (let i = 0; i < FILE_ENDINGS.length; i++) {
    const wanted = FILE_ENDINGS[i];
    for (let j = 0; j < assets.length; j++) {
      const asset = assets[j];
      if (asset.name.endsWith(wanted.ending)) {
        document.getElementById(wanted.cardId).href = asset.browser_download_url;
        break;
      }
    }
  }

  // The main button downloads the file for this visitor's system
  if (yourCardId !== '') {
    mainButton.href = document.getElementById(yourCardId).href;
  }

  // Show the version number
  const version = String(release.tag_name || '').replace(/^v/, '');
  if (version !== '') {
    const versionLine = document.querySelector('.version-line');
    versionLine.textContent = 'Version ' + version + ' · Free for Mac, Windows and Linux.';
    document.querySelector('.download-note').textContent = 'Version ' + version + ', free for Mac, Windows and Linux.';
  }
}

setUpDownloads();
