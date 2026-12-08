// News for one language only (built from news.js by vite.config.js, virtual:news/<lang>).
// Each item keeps its shape, with just that language: item.title[language], item.content[language]...
// loadNews returns the same promise every time, so components can pass it to React's use().
const loaders = {
    ca: () => import('virtual:news/ca'),
    es: () => import('virtual:news/es'),
    en: () => import('virtual:news/en'),
    fr: () => import('virtual:news/fr'),
};

const cache = {};

export function loadNews(lang) {
    const key = loaders[lang] ? lang : 'ca';
    if (!cache[key]) {
        cache[key] = loaders[key]().then((m) => m.news);
        // A failed download (e.g. offline) may be retried later
        cache[key].catch(() => delete cache[key]);
    }
    return cache[key];
}
