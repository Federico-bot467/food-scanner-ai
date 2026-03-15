/*
  Instructions:
  - For production, do not call OpenAI directly from the browser. Use a proxy server.
  - The proxy should accept the same JSON body as the OpenAI Responses API and return the JSON response.
  - Local storage is used for demo auth and favorites only.
*/

const STORAGE_KEYS = {
  users: 'chefLensUsers',
  session: 'chefLensSession',
  settings: 'chefLensSettings',
  lang: 'chefLensLang'
};

const i18n = {
  en: {
    appName: 'ChefLens',
    tagline: 'Scan food. Get smart recipes.',
    tabHome: 'Home',
    tabFavorites: 'Favorites',
    accountTitle: 'Account',
    accountSubtitle: 'Sign in to save favorites.',
    login: 'Log in',
    signup: 'Sign up',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    emailPlaceholder: 'you@example.com',
    passwordPlaceholder: 'password',
    welcome: 'Welcome',
    logout: 'Log out',
    scanTitle: 'Scan Food',
    scanSubtitle: 'Point your camera and capture a clear shot.',
    openCamera: 'Open camera',
    uploadPhoto: 'Upload photo',
    foodsDetected: 'Foods detected',
    recipesSuggested: 'Recipe ideas',
    saveFavorites: 'Save to favorites',
    aiSettingsTitle: 'AI settings',
    aiSettingsSubtitle: 'Choose how recognition runs.',
    aiModeLabel: 'Recognition mode',
    modeDemo: 'Demo (local sample)',
    modeOpenAI: 'OpenAI API (direct)',
    modeProxy: 'OpenAI API (proxy)',
    apiKeyLabel: 'OpenAI API key',
    apiKeyHelp: 'Stored locally for demo only. Use a proxy in production.',
    apiKeyPlaceholder: 'sk-...',
    proxyLabel: 'Proxy URL',
    proxyHelp: 'Your server should forward this request to OpenAI.',
    proxyPlaceholder: '/api/food-detect',
    saveSettings: 'Save settings',
    howTitle: 'How it works',
    howSubtitle: 'Scroll to learn the flow.',
    howScanTitle: 'How to scan food',
    howScanBody: 'Tap Open camera, center the food, and capture a clear image.',
    howSaveTitle: 'How to save favorites',
    howSaveBody: 'Log in, then tap Save to favorites after a scan.',
    howRecipesTitle: 'How recipes work',
    howRecipesBody: 'We suggest recipes based on one or multiple detected foods.',
    favoritesTitle: 'Favorites',
    favoritesSubtitle: 'Saved foods appear here.',
    favoritesEmpty: 'No favorites yet.',
    favoritesLogin: 'Log in to view and save favorites.',
    favoritesLabel: 'Favorites',
    removeFavorite: 'Remove',
    cameraTitle: 'Camera',
    cameraSubtitle: 'Hold steady for best results.',
    capture: 'Capture',
    close: 'Close',
    resultsEmpty: 'No results yet. Scan a food to begin.',
    recipesEmpty: 'No recipe ideas yet.',
    statusReady: 'Ready to scan.',
    statusDetecting: 'Detecting food...',
    statusError: 'We could not detect food. Try again.',
    statusNoFood: 'No food detected. Try a closer shot.',
    statusNeedLogin: 'Please log in to save favorites.',
    statusSaved: 'Saved to favorites.',
    statusSettingsSaved: 'Settings saved.',
    authLoginSuccess: 'Logged in successfully.',
    authSignupSuccess: 'Account created. You are now logged in.',
    authInvalid: 'Invalid email or password.',
    authExists: 'Account already exists.',
    authRequired: 'Email and password are required.',
    missingApiKey: 'Missing API key. Add it in AI settings.'
  },
  it: {
    appName: 'ChefLens',
    tagline: 'Scansiona il cibo. Ricette intelligenti.',
    tabHome: 'Home',
    tabFavorites: 'Preferiti',
    accountTitle: 'Account',
    accountSubtitle: 'Accedi per salvare i preferiti.',
    login: 'Accedi',
    signup: 'Registrati',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    emailPlaceholder: 'tuo@email.com',
    passwordPlaceholder: 'password',
    welcome: 'Benvenuto',
    logout: 'Esci',
    scanTitle: 'Scansione cibo',
    scanSubtitle: 'Punta la camera e scatta una foto nitida.',
    openCamera: 'Apri camera',
    uploadPhoto: 'Carica foto',
    foodsDetected: 'Cibi rilevati',
    recipesSuggested: 'Idee ricetta',
    saveFavorites: 'Salva nei preferiti',
    aiSettingsTitle: 'Impostazioni AI',
    aiSettingsSubtitle: 'Scegli come avviene il riconoscimento.',
    aiModeLabel: 'Modalita riconoscimento',
    modeDemo: 'Demo (campione locale)',
    modeOpenAI: 'OpenAI API (diretto)',
    modeProxy: 'OpenAI API (proxy)',
    apiKeyLabel: 'OpenAI API key',
    apiKeyHelp: 'Salvata localmente solo per demo. Usa un proxy in produzione.',
    apiKeyPlaceholder: 'sk-...',
    proxyLabel: 'URL proxy',
    proxyHelp: 'Il tuo server deve inoltrare la richiesta a OpenAI.',
    proxyPlaceholder: '/api/food-detect',
    saveSettings: 'Salva impostazioni',
    howTitle: 'Come funziona',
    howSubtitle: 'Scorri per capire il flusso.',
    howScanTitle: 'Come scansionare il cibo',
    howScanBody: 'Tocca Apri camera, centra il cibo e scatta una foto.',
    howSaveTitle: 'Come salvare i preferiti',
    howSaveBody: 'Accedi e poi tocca Salva nei preferiti dopo la scansione.',
    howRecipesTitle: 'Come funzionano le ricette',
    howRecipesBody: 'Suggeriamo ricette basate su uno o piu cibi.',
    favoritesTitle: 'Preferiti',
    favoritesSubtitle: 'I cibi salvati appaiono qui.',
    favoritesEmpty: 'Nessun preferito salvato.',
    favoritesLogin: 'Accedi per vedere e salvare i preferiti.',
    favoritesLabel: 'Preferiti',
    removeFavorite: 'Rimuovi',
    cameraTitle: 'Camera',
    cameraSubtitle: 'Tieni fermo per risultati migliori.',
    capture: 'Scatta',
    close: 'Chiudi',
    resultsEmpty: 'Nessun risultato. Scansiona un cibo per iniziare.',
    recipesEmpty: 'Nessuna ricetta suggerita.',
    statusReady: 'Pronto per la scansione.',
    statusDetecting: 'Rilevamento cibo...',
    statusError: 'Impossibile rilevare il cibo. Riprova.',
    statusNoFood: 'Nessun cibo rilevato. Avvicina la camera.',
    statusNeedLogin: 'Accedi per salvare i preferiti.',
    statusSaved: 'Salvato nei preferiti.',
    statusSettingsSaved: 'Impostazioni salvate.',
    authLoginSuccess: 'Accesso riuscito.',
    authSignupSuccess: 'Account creato. Sei connesso.',
    authInvalid: 'Email o password non validi.',
    authExists: 'Account gia esistente.',
    authRequired: 'Email e password sono richieste.',
    missingApiKey: 'API key mancante. Aggiungila nelle impostazioni AI.'
  }
};

const recipeTemplates = {
  en: {
    single: [
      '{food} and herb saute',
      'Roasted {food} with garlic',
      '{food} grain bowl'
    ],
    multi: [
      '{foods} skillet',
      '{foods} warm salad',
      '{foods} rice bowl'
    ]
  },
  it: {
    single: [
      '{food} saltato alle erbe',
      '{food} al forno con aglio',
      'Bowl di {food} e cereali'
    ],
    multi: [
      'Padella di {foods}',
      'Insalata tiepida di {foods}',
      'Bowl di riso con {foods}'
    ]
  }
};

let ui = {};
let state = {
  lang: 'en',
  foods: [],
  recipes: [],
  status: 'ready',
  statusKey: 'statusReady',
  authMode: 'login',
  cameraStream: null
};

let settings = {
  mode: 'demo',
  apiKey: '',
  proxyUrl: '/api/food-detect'
};

document.addEventListener('DOMContentLoaded', () => {
  ui = {
    langButtons: Array.from(document.querySelectorAll('.lang-switch .pill')),
    tabButtons: Array.from(document.querySelectorAll('.tab')),
    views: Array.from(document.querySelectorAll('.view')),
    status: document.getElementById('status'),
    foodsList: document.getElementById('foodsList'),
    recipesList: document.getElementById('recipesList'),
    favoriteBtn: document.getElementById('favoriteBtn'),
    openCameraBtn: document.getElementById('openCameraBtn'),
    uploadInput: document.getElementById('uploadInput'),
    cameraModal: document.getElementById('cameraModal'),
    cameraVideo: document.getElementById('cameraVideo'),
    cameraCanvas: document.getElementById('cameraCanvas'),
    captureBtn: document.getElementById('captureBtn'),
    closeCameraBtn: document.getElementById('closeCameraBtn'),
    cameraMessage: document.getElementById('cameraMessage'),
    aiMode: document.getElementById('aiMode'),
    apiKeyInput: document.getElementById('apiKeyInput'),
    proxyUrlInput: document.getElementById('proxyUrlInput'),
    saveSettingsBtn: document.getElementById('saveSettingsBtn'),
    authTabs: Array.from(document.querySelectorAll('.auth-tab')),
    authForm: document.getElementById('authForm'),
    authMessage: document.getElementById('authMessage'),
    authSubmit: document.getElementById('authSubmit'),
    emailInput: document.getElementById('emailInput'),
    passwordInput: document.getElementById('passwordInput'),
    loggedInPanel: document.getElementById('loggedInPanel'),
    authForms: document.getElementById('authForms'),
    userEmail: document.getElementById('userEmail'),
    favoriteCount: document.getElementById('favoriteCount'),
    logoutBtn: document.getElementById('logoutBtn'),
    favoritesList: document.getElementById('favoritesList')
  };

  loadSettings();
  initLanguage();
  bindEvents();
  renderAuth();
  renderResults();
  renderFavorites();
  setStatus('ready', 'statusReady');
});

function t(key) {
  return (i18n[state.lang] && i18n[state.lang][key]) || i18n.en[key] || key;
}

function initLanguage() {
  const stored = localStorage.getItem(STORAGE_KEYS.lang);
  const browser = (navigator.language || '').toLowerCase().startsWith('it') ? 'it' : 'en';
  setLanguage(stored || browser);
}

function setLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);
  ui.langButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  applyTranslations();
  if (state.statusKey) {
    setStatus(state.status, state.statusKey);
  }
  renderResults();
  renderFavorites();
  renderAuth();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = t(key);
  });
}

function bindEvents() {
  ui.langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  ui.tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  ui.openCameraBtn.addEventListener('click', openCamera);
  ui.closeCameraBtn.addEventListener('click', closeCamera);
  ui.captureBtn.addEventListener('click', capturePhoto);
  ui.uploadInput.addEventListener('change', handleUpload);
  ui.favoriteBtn.addEventListener('click', () => addFavorites(state.foods));
  ui.saveSettingsBtn.addEventListener('click', saveSettingsFromUI);

  ui.authTabs.forEach((btn) => {
    btn.addEventListener('click', () => setAuthMode(btn.dataset.auth));
  });

  ui.authForm.addEventListener('submit', handleAuthSubmit);
  ui.logoutBtn.addEventListener('click', logoutUser);
}

function switchView(viewId) {
  ui.views.forEach((view) => {
    view.classList.toggle('active', view.id === viewId);
  });
  ui.tabButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewId);
  });
}

function setStatus(kind, key, overrideText) {
  state.status = kind;
  state.statusKey = key;
  ui.status.dataset.status = kind;
  ui.status.textContent = overrideText || t(key);
}

function renderResults() {
  ui.foodsList.innerHTML = '';
  ui.recipesList.innerHTML = '';

  if (!state.foods.length) {
    ui.foodsList.innerHTML = `<li class="list-empty">${t('resultsEmpty')}</li>`;
    ui.recipesList.innerHTML = `<li class="list-empty">${t('recipesEmpty')}</li>`;
    ui.favoriteBtn.disabled = true;
    return;
  }

  state.foods.forEach((food) => {
    const item = document.createElement('li');
    item.textContent = titleCase(food);
    ui.foodsList.appendChild(item);
  });

  state.recipes.forEach((recipe) => {
    const item = document.createElement('li');
    item.textContent = recipe;
    ui.recipesList.appendChild(item);
  });

  ui.favoriteBtn.disabled = !getCurrentUser();
}

function renderFavorites() {
  ui.favoritesList.innerHTML = '';
  const user = getCurrentUser();

  if (!user) {
    ui.favoritesList.innerHTML = `<p class="muted">${t('favoritesLogin')}</p>`;
    return;
  }

  if (!user.favorites || user.favorites.length === 0) {
    ui.favoritesList.innerHTML = `<p class="muted">${t('favoritesEmpty')}</p>`;
    return;
  }

  user.favorites.forEach((food) => {
    const item = document.createElement('div');
    item.className = 'favorite-item';

    const title = document.createElement('h4');
    title.textContent = titleCase(food);

    const remove = document.createElement('button');
    remove.className = 'ghost';
    remove.type = 'button';
    remove.textContent = t('removeFavorite');
    remove.addEventListener('click', () => removeFavorite(food));

    item.appendChild(title);
    item.appendChild(remove);
    ui.favoritesList.appendChild(item);
  });
}

function renderAuth() {
  const user = getCurrentUser();

  if (user) {
    ui.authForms.hidden = true;
    ui.loggedInPanel.hidden = false;
    ui.userEmail.textContent = user.email;
    const count = (user.favorites || []).length;
    ui.favoriteCount.textContent = `${t('favoritesLabel')}: ${count}`;
  } else {
    ui.authForms.hidden = false;
    ui.loggedInPanel.hidden = true;
    setAuthMode(state.authMode);
  }
}

function setAuthMode(mode) {
  state.authMode = mode;
  ui.authTabs.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.auth === mode);
  });
  ui.authSubmit.textContent = t(mode === 'login' ? 'login' : 'signup');
  ui.authMessage.textContent = '';
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const email = ui.emailInput.value.trim().toLowerCase();
  const password = ui.passwordInput.value.trim();

  if (!email || !password) {
    ui.authMessage.textContent = t('authRequired');
    return;
  }

  if (state.authMode === 'login') {
    const user = loginUser(email, password);
    if (!user) {
      ui.authMessage.textContent = t('authInvalid');
      return;
    }
    ui.authMessage.textContent = t('authLoginSuccess');
  } else {
    const result = signupUser(email, password);
    if (!result) {
      ui.authMessage.textContent = t('authExists');
      return;
    }
    ui.authMessage.textContent = t('authSignupSuccess');
  }

  ui.authForm.reset();
  renderAuth();
  renderFavorites();
  renderResults();
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return null;
  }
  setSession(user.id);
  return user;
}

function signupUser(email, password) {
  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    return null;
  }
  const user = {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `user-${Date.now()}`,
    email,
    password,
    favorites: [],
    createdAt: new Date().toISOString()
  };
  users.push(user);
  setUsers(users);
  setSession(user.id);
  return user;
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.session);
  renderAuth();
  renderFavorites();
  renderResults();
}

function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
}

function setUsers(users) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function getSession() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || 'null');
}

function setSession(userId) {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify({ userId }));
}

function getCurrentUser() {
  const session = getSession();
  if (!session) {
    return null;
  }
  const users = getUsers();
  return users.find((u) => u.id === session.userId) || null;
}

function updateUser(updated) {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === updated.id);
  if (index === -1) {
    return;
  }
  users[index] = updated;
  setUsers(users);
}

function addFavorites(foods) {
  if (!foods.length) {
    return;
  }
  const user = getCurrentUser();
  if (!user) {
    setStatus('error', 'statusNeedLogin');
    return;
  }
  const normalized = normalizeFoods(foods);
  const merged = new Set(user.favorites || []);
  normalized.forEach((food) => merged.add(food));
  user.favorites = Array.from(merged);
  updateUser(user);
  setStatus('ready', 'statusSaved');
  renderAuth();
  renderFavorites();
}

function removeFavorite(food) {
  const user = getCurrentUser();
  if (!user) {
    return;
  }
  user.favorites = (user.favorites || []).filter((item) => item !== food);
  updateUser(user);
  renderAuth();
  renderFavorites();
}

function loadSettings() {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || '{}');
  settings = {
    ...settings,
    ...stored
  };
  ui.aiMode.value = settings.mode;
  ui.apiKeyInput.value = settings.apiKey;
  ui.proxyUrlInput.value = settings.proxyUrl;
}

function saveSettingsFromUI() {
  settings.mode = ui.aiMode.value;
  settings.apiKey = ui.apiKeyInput.value.trim();
  settings.proxyUrl = ui.proxyUrlInput.value.trim() || '/api/food-detect';
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  setStatus('ready', 'statusSettingsSaved');
}

async function openCamera() {
  ui.cameraMessage.textContent = '';
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    ui.cameraMessage.textContent = t('statusError');
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false
    });
    state.cameraStream = stream;
    ui.cameraVideo.srcObject = stream;
    ui.cameraModal.classList.add('active');
    ui.cameraModal.setAttribute('aria-hidden', 'false');
  } catch (error) {
    ui.cameraMessage.textContent = t('statusError');
  }
}

function closeCamera() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((track) => track.stop());
    state.cameraStream = null;
  }
  ui.cameraVideo.srcObject = null;
  ui.cameraModal.classList.remove('active');
  ui.cameraModal.setAttribute('aria-hidden', 'true');
}

async function capturePhoto() {
  if (!ui.cameraVideo.videoWidth) {
    ui.cameraMessage.textContent = t('statusError');
    return;
  }
  const dataUrl = drawToCanvas(ui.cameraVideo);
  closeCamera();
  await analyzeImage(dataUrl);
}

async function handleUpload(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const dataUrl = await fileToDataUrl(file);
  await analyzeImage(dataUrl);
  ui.uploadInput.value = '';
}

async function analyzeImage(imageDataUrl) {
  setStatus('detecting', 'statusDetecting');
  try {
    const foods = await recognizeFoods(imageDataUrl);
    const normalized = normalizeFoods(foods);
    state.foods = normalized;
    state.recipes = buildRecipes(normalized);

    if (!normalized.length) {
      setStatus('error', 'statusNoFood');
    } else {
      setStatus('ready', 'statusReady');
    }
  } catch (error) {
    setStatus('error', 'statusError');
  }

  renderResults();
}

async function recognizeFoods(imageDataUrl) {
  if (settings.mode === 'demo') {
    return demoFoods();
  }

  if (settings.mode === 'openai') {
    return recognizeFoodsOpenAI(imageDataUrl);
  }

  return recognizeFoodsProxy(imageDataUrl);
}

async function recognizeFoodsOpenAI(imageDataUrl) {
  if (!settings.apiKey) {
    throw new Error(t('missingApiKey'));
  }
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${settings.apiKey}`
    },
    body: JSON.stringify(buildOpenAIBody(imageDataUrl))
  });

  if (!response.ok) {
    throw new Error('OpenAI request failed');
  }

  const data = await response.json();
  return parseFoodsFromResponse(data);
}

async function recognizeFoodsProxy(imageDataUrl) {
  const response = await fetch(settings.proxyUrl || '/api/food-detect', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(buildOpenAIBody(imageDataUrl))
  });

  if (!response.ok) {
    throw new Error('Proxy request failed');
  }

  const data = await response.json();
  return parseFoodsFromResponse(data);
}

function buildOpenAIBody(imageDataUrl) {
  return {
    model: 'gpt-4.1-mini',
    input: [
      {
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: 'Identify foods in the image. Return JSON only with {"foods":["..."]}. Use simple singular nouns, lower case, max 5 items. If none, return {"foods":[]}."
          },
          {
            type: 'input_image',
            image_url: imageDataUrl
          }
        ]
      }
    ],
    max_output_tokens: 120,
    temperature: 0.2
  };
}

function parseFoodsFromResponse(data) {
  const text = extractOutputText(data);
  const json = safeJsonParse(text);
  if (json && Array.isArray(json.foods)) {
    return json.foods;
  }
  if (!text) {
    return [];
  }
  return text
    .split(/[,\n]/)
    .map((item) => item.replace(/^[\s-]+/, '').trim())
    .filter(Boolean);
}

function extractOutputText(data) {
  if (!data) {
    return '';
  }
  if (typeof data.output_text === 'string') {
    return data.output_text;
  }
  if (!Array.isArray(data.output)) {
    return '';
  }
  const parts = [];
  data.output.forEach((item) => {
    if (item.type === 'message' && Array.isArray(item.content)) {
      item.content.forEach((piece) => {
        if (piece.type === 'output_text' && piece.text) {
          parts.push(piece.text);
        }
      });
    }
  });
  return parts.join('\n').trim();
}

function safeJsonParse(text) {
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) {
      return null;
    }
    try {
      return JSON.parse(match[0]);
    } catch (innerError) {
      return null;
    }
  }
}

function normalizeFoods(foods) {
  return Array.from(
    new Set(
      (foods || [])
        .map((food) => String(food).toLowerCase().trim())
        .filter(Boolean)
    )
  ).slice(0, 5);
}

function buildRecipes(foods) {
  if (!foods.length) {
    return [];
  }
  const templates = recipeTemplates[state.lang] || recipeTemplates.en;
  if (foods.length === 1) {
    const food = titleCase(foods[0]);
    return templates.single.map((template) => template.replace('{food}', food));
  }
  const foodsText = joinFoods(state.lang, foods.slice(0, 3).map(titleCase));
  return templates.multi.map((template) => template.replace('{foods}', foodsText));
}

function joinFoods(lang, foods) {
  const conj = lang === 'it' ? 'e' : 'and';
  if (foods.length <= 1) {
    return foods[0] || '';
  }
  if (foods.length === 2) {
    return `${foods[0]} ${conj} ${foods[1]}`;
  }
  const last = foods[foods.length - 1];
  const initial = foods.slice(0, -1).join(', ');
  return `${initial} ${conj} ${last}`;
}

function titleCase(value) {
  if (!value) {
    return '';
  }
  return value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function demoFoods() {
  const pool = ['tomato', 'basil', 'chicken', 'pasta', 'garlic', 'mushroom', 'spinach', 'cheese', 'potato', 'egg'];
  const count = Math.random() < 0.45 ? 1 : 2 + Math.floor(Math.random() * 2);
  const shuffled = pool.sort(() => 0.5 - Math.random());
  return new Promise((resolve) => {
    setTimeout(() => resolve(shuffled.slice(0, count)), 600);
  });
}

function drawToCanvas(source) {
  const canvas = ui.cameraCanvas;
  const context = canvas.getContext('2d');
  const width = source.videoWidth || source.naturalWidth || source.width;
  const height = source.videoHeight || source.naturalHeight || source.height;
  const maxSize = 900;
  const scale = Math.min(maxSize / width, maxSize / height, 1);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      image.onload = () => resolve(drawToCanvas(image));
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
