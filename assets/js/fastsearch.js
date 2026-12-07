import * as params from '@params';

const resList = document.getElementById('searchResults');
const sInput = document.getElementById('searchInput');
const searchBox = document.getElementById('searchbox');
const searchStatus = document.getElementById('searchStatus');

let fuse;
let hasError = false;
let currentElement = null;
let firstResult = null;
let lastResult = null;

const defaultFuseOptions = {
    distance: 100,
    threshold: 0.4,
    ignoreLocation: true,
    keys: ['title', 'permalink', 'summary', 'content']
};

const searchIndexFields = ['title', 'content', 'permalink', 'summary'];

const isValidSearchIndex = (data) => Array.isArray(data) && data.every((entry) => (
    entry !== null
    && typeof entry === 'object'
    && !Array.isArray(entry)
    && searchIndexFields.every((field) => typeof entry[field] === 'string')
));

const buildFuseOptions = () => {
    if (!params.fuseOpts) {
        return defaultFuseOptions;
    }

    return {
        isCaseSensitive: params.fuseOpts.iscasesensitive ?? false,
        includeScore: params.fuseOpts.includescore ?? false,
        includeMatches: params.fuseOpts.includematches ?? false,
        minMatchCharLength: params.fuseOpts.minmatchcharlength ?? 1,
        shouldSort: params.fuseOpts.shouldsort ?? true,
        findAllMatches: params.fuseOpts.findallmatches ?? false,
        keys: params.fuseOpts.keys ?? defaultFuseOptions.keys,
        location: params.fuseOpts.location ?? 0,
        threshold: params.fuseOpts.threshold ?? defaultFuseOptions.threshold,
        distance: params.fuseOpts.distance ?? defaultFuseOptions.distance,
        ignoreLocation: params.fuseOpts.ignorelocation ?? defaultFuseOptions.ignoreLocation
    };
};

const debounce = (fn, delay) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = window.setTimeout(() => fn(...args), delay);
    };
};

const clearResults = () => {
    currentElement = null;
    firstResult = null;
    lastResult = null;
    resList.replaceChildren();
};

const setStatus = (state, message, actionLabel, action) => {
    searchStatus.replaceChildren();
    searchStatus.dataset.state = state;
    searchStatus.setAttribute('role', state === 'error' ? 'alert' : 'status');

    if (!message) {
        delete searchStatus.dataset.state;
        return;
    }

    if (state === 'empty' || state === 'error') {
        const icon = document.createElement('span');
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = state === 'error' ? '!' : '×';
        searchStatus.appendChild(icon);
    }

    const text = document.createElement('span');
    text.textContent = message;
    searchStatus.appendChild(text);

    if (actionLabel && action) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = state === 'error' ? 'search-retry-btn' : 'search-clear-btn';
        button.textContent = actionLabel;
        button.addEventListener('click', action);
        searchStatus.appendChild(button);
    }
};

const retrySearch = () => initSearch({ restoreFocus: true });

const renderError = (focusRetry = false) => {
    clearResults();
    setStatus(
        'error',
        'Unable to load the search index. Check your connection and try again.',
        'Retry',
        retrySearch
    );

    if (focusRetry) {
        searchStatus.querySelector('.search-retry-btn')?.focus();
    }
};

const reset = () => {
    clearResults();
    sInput.value = '';
    if (hasError) {
        renderError();
    } else {
        setStatus('', '');
    }
    sInput.focus();
};

const setActiveResult = (element) => {
    document.querySelectorAll('.focus').forEach((item) => item.classList.remove('focus'));

    if (!element) {
        return;
    }

    element.focus();
    element.parentElement?.classList.add('focus');
    currentElement = element;
};

const createResultIcon = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '24');
    svg.setAttribute('height', '24');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('feather', 'feather-chevrons-right');

    for (const points of ['13 17 18 12 13 7', '6 17 11 12 6 7']) {
        const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        polyline.setAttribute('points', points);
        svg.appendChild(polyline);
    }

    return svg;
};

const renderResults = (results, query) => {
    clearResults();

    if (!Array.isArray(results) || results.length === 0) {
        setStatus(
            'empty',
            `No results found for "${query}". Try a shorter keyword or check spelling.`,
            'Clear search',
            reset
        );
        return;
    }

    const fragment = document.createDocumentFragment();

    for (const result of results) {
        const li = document.createElement('li');
        const titleText = document.createTextNode(result.item.title);
        const link = document.createElement('a');
        link.className = 'entry-link';
        link.href = result.item.permalink;
        link.setAttribute('aria-label', result.item.title);

        li.appendChild(titleText);
        li.appendChild(createResultIcon());
        li.appendChild(link);
        fragment.appendChild(li);
    }

    resList.appendChild(fragment);
    firstResult = resList.firstElementChild;
    lastResult = resList.lastElementChild;
    setStatus('results', `${results.length} ${results.length === 1 ? 'result' : 'results'} for "${query}"`);
};

const performSearch = () => {
    if (hasError) {
        return;
    }

    if (!fuse) {
        return;
    }

    const query = sInput.value.trim();
    if (!query) {
        clearResults();
        setStatus('', '');
        return;
    }

    const searchOptions = params.fuseOpts?.limit ? { limit: params.fuseOpts.limit } : undefined;
    const results = searchOptions ? fuse.search(query, searchOptions) : fuse.search(query);
    renderResults(results, query);
};

async function initSearch({ restoreFocus = false } = {}) {
    if (!sInput || !resList || !searchStatus) {
        return;
    }

    hasError = false;
    fuse = null;
    setStatus('loading', 'Loading search index…');

    try {
        const response = await fetch('../index.json');
        if (!response.ok) {
            throw new Error(`Search index load failed: ${response.status}`);
        }

        const data = await response.json();
        if (!isValidSearchIndex(data)) {
            throw new TypeError('Search index has an invalid structure.');
        }

        fuse = new Fuse(data, buildFuseOptions());
        performSearch();
        if (restoreFocus || !sInput.value.trim()) {
            sInput.focus();
        }
    } catch (error) {
        console.error('Unable to load search index.', error);
        hasError = true;
        renderError(restoreFocus);
    }
}

window.addEventListener('load', () => initSearch());
sInput?.addEventListener('input', debounce(performSearch, 150));
sInput?.addEventListener('search', () => {
    if (!sInput.value) {
        reset();
    }
});

document.addEventListener('keydown', (event) => {
    const { key } = event;
    const active = document.activeElement;
    const isInSearchBox = searchBox?.contains(active);

    if (key === 'Escape' && isInSearchBox) {
        reset();
        return;
    }

    if (!firstResult || !isInSearchBox) {
        return;
    }

    if (key === 'ArrowDown') {
        event.preventDefault();

        if (active === sInput) {
            setActiveResult(firstResult.querySelector('.entry-link'));
        } else if (active?.parentElement !== lastResult) {
            setActiveResult(active?.parentElement?.nextElementSibling?.querySelector('.entry-link'));
        }
    } else if (key === 'ArrowUp') {
        event.preventDefault();

        if (active?.parentElement === firstResult) {
            setActiveResult(sInput);
        } else if (active !== sInput) {
            setActiveResult(active?.parentElement?.previousElementSibling?.querySelector('.entry-link'));
        }
    } else if (key === 'ArrowRight' && active?.matches?.('.entry-link')) {
        active.click();
    }
});
