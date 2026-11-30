// Spin plan helpers for the names wheel and the gifts wheel.
const FEATURED = ['ashish', 'sai mundra'];

const normalize = (text) => String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();

const readList = (key) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const featuredKey = (name) => FEATURED.find((key) => normalize(name).includes(key)) || null;

const isShirt = (name) => /t[-\s]?shirt/i.test(String(name || ''));

const featuredWinners = () =>
  new Set(readList('spinHistory').map((item) => featuredKey(item.winner)).filter(Boolean));

// Names wheel: the next featured entry that has not been picked yet.
const pickNameIndex = (entries) => {
  const done = featuredWinners();
  const index = entries.findIndex((entry) => {
    const key = featuredKey(entry.name);
    return key && !done.has(key);
  });
  return index === -1 ? null : index;
};

// Gifts wheel: a T-shirt for every featured winner still waiting for a gift.
const pickGiftIndex = (entries) => {
  const given = readList('giftSpinHistory').filter((item) => isShirt(item.winner)).length;
  if (featuredWinners().size - given <= 0) return null;
  const index = entries.findIndex((entry) => isShirt(entry.name));
  return index === -1 ? null : index;
};

export const getSpinPlan = (gameKey) => (gameKey === 'gifts' ? pickGiftIndex : pickNameIndex);
