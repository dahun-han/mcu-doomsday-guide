/**
 * RFC 4180 compliant CSV parser with zero external dependencies.
 * Handles quoted fields, escaped double-quotes (""), CRLF/LF newlines, and UTF-8 BOM.
 */
export function parseCSV(text) {
  const cleanText = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];

    if (inQuotes) {
      if (ch === '"') {
        if (cleanText[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r') {
        if (cleanText[i + 1] === '\n') {
          i++;
        }
        row.push(field.trim());
        if (row.some((cell) => cell !== '')) {
          rows.push(row);
        }
        row = [];
        field = '';
      } else if (ch === '\n') {
        row.push(field.trim());
        if (row.some((cell) => cell !== '')) {
          rows.push(row);
        }
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== '')) {
      rows.push(row);
    }
  }

  if (rows.length < 2) return [];

  const headers = rows[0];
  return rows.slice(1).map((cols) => {
    const record = {};
    headers.forEach((header, idx) => {
      record[header] = cols[idx] !== undefined ? cols[idx] : '';
    });
    return record;
  });
}

function splitPipe(value) {
  if (!value) return [];
  return value
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean);
}

async function fetchCSV(relativePath) {
  const response = await fetch(relativePath);
  if (!response.ok) {
    throw new Error(`CSV 로드 실패 (${response.status}): ${relativePath}`);
  }
  const text = await response.text();
  return parseCSV(text);
}

/**
 * Loads all 5 CSV files in parallel using relative paths (GitHub Pages subpath safe)
 * and builds ID-based Maps and relationship indices.
 */
export async function loadAllData() {
  const [factionsRaw, charactersRaw, moviesRaw, eventsRaw, arcsRaw] = await Promise.all([
    fetchCSV('./data/factions.csv'),
    fetchCSV('./data/characters.csv'),
    fetchCSV('./data/movies.csv'),
    fetchCSV('./data/events.csv'),
    fetchCSV('./data/character_arcs.csv'),
  ]);

  const factions = factionsRaw.map((f) => ({
    ...f,
    theme_color: f.theme_color || '#3b82f6',
  }));
  const factionMap = new Map(factions.map((f) => [f.faction_id, f]));

  const movies = moviesRaw.map((m) => ({
    ...m,
    key_char_ids: splitPipe(m.key_char_ids),
  }));
  const movieMap = new Map(movies.map((m) => [m.movie_id, m]));

  const characters = charactersRaw.map((c) => ({
    ...c,
    is_legacy: String(c.is_legacy).toLowerCase() === 'true',
  }));
  const characterMap = new Map(characters.map((c) => [c.char_id, c]));

  const charactersByFaction = new Map();
  factions.forEach((f) => charactersByFaction.set(f.faction_id, []));
  characters.forEach((c) => {
    if (!charactersByFaction.has(c.faction_id)) {
      charactersByFaction.set(c.faction_id, []);
    }
    charactersByFaction.get(c.faction_id).push(c);
  });

  const events = eventsRaw
    .map((e) => ({
      ...e,
      sort_order: Number(e.sort_order) || 0,
      char_ids: splitPipe(e.char_ids),
      is_spoiler: String(e.is_spoiler).toLowerCase() === 'true',
    }))
    .sort((a, b) => a.sort_order - b.sort_order);

  const eventMap = new Map(events.map((e) => [e.event_id, e]));
  const mainEvents = events.filter((e) => e.branch_type === 'MAIN');
  const branchEvents = events.filter((e) => e.branch_type === 'MULTIVERSE_BRANCH');

  const branchesByMainEvent = new Map();
  branchEvents.forEach((branch) => {
    const mainId = branch.linked_main_event_id;
    if (!mainId) return;
    if (!branchesByMainEvent.has(mainId)) {
      branchesByMainEvent.set(mainId, []);
    }
    branchesByMainEvent.get(mainId).push(branch);
  });

  const characterArcs = arcsRaw;
  const arcsByChar = new Map();
  const arcsByEvent = new Map();

  characterArcs.forEach((arc) => {
    if (!arcsByChar.has(arc.char_id)) {
      arcsByChar.set(arc.char_id, new Map());
    }
    arcsByChar.get(arc.char_id).set(arc.event_id, arc);

    if (!arcsByEvent.has(arc.event_id)) {
      arcsByEvent.set(arc.event_id, []);
    }
    arcsByEvent.get(arc.event_id).push(arc);
  });

  return {
    factions,
    factionMap,
    characters,
    characterMap,
    charactersByFaction,
    movies,
    movieMap,
    events,
    eventMap,
    mainEvents,
    branchEvents,
    branchesByMainEvent,
    characterArcs,
    arcsByChar,
    arcsByEvent,
  };
}

/**
 * Shared HTML-escaping and visual fallback helpers used by all renderers.
 */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getInitials(name) {
  if (!name) return '?';
  const cleaned = name.replace(/['"()]/g, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export function formatUniverseShort(universeId) {
  if (!universeId) return '미상';
  if (universeId.includes('199999') || universeId.includes('616')) return '지구-616';
  if (universeId.includes('828')) return '지구-828';
  if (universeId.includes('10005')) return '지구-10005';
  if (universeId.includes('838')) return '지구-838';
  if (universeId.includes('TVA')) return 'TVA';
  if (universeId.includes('시니스터')) return '붕괴 차원';
  return universeId;
}

export function getUniverseColor(universeId) {
  if (!universeId) return '#94a3b8';
  if (universeId.includes('828')) return '#06b6d4';
  if (universeId.includes('10005')) return '#eab308';
  if (universeId.includes('TVA')) return '#f97316';
  if (universeId.includes('838')) return '#ec4899';
  if (universeId.includes('시니스터')) return '#dc2626';
  return '#3b82f6';
}

/**
 * Attaches clean fallback handlers to all local images inside a container.
 * When a local image file does not exist yet, hides the broken <img> and reveals
 * the styled CSS placeholder sibling without layout shifts.
 */
export function bindImageFallbacks(container) {
  const images = container.querySelectorAll('img[data-fallback]');
  images.forEach((img) => {
    const showFallback = () => {
      img.hidden = true;
      const wrapper = img.closest('.media-frame');
      if (wrapper) {
        wrapper.classList.remove('is-loaded');
        wrapper.classList.add('is-fallback');
      }
    };

    const showImage = () => {
      img.hidden = false;
      const wrapper = img.closest('.media-frame');
      if (wrapper) {
        wrapper.classList.remove('is-fallback');
        wrapper.classList.add('is-loaded');
      }
    };

    img.addEventListener('error', showFallback, { once: true });
    img.addEventListener('load', showImage, { once: true });

    if (img.complete) {
      if (img.naturalWidth === 0) {
        showFallback();
      } else {
        showImage();
      }
    }
  });
}
