// Direct import from node_modules to bypass Vite resolution issues with algoliasearch v4 imports
// @ts-ignore
import algoliasearch from '../node_modules/algoliasearch/dist/algoliasearch-lite.esm.browser.js';

const appId = import.meta.env.VITE_ALGOLIA_APP_ID;
const apiKey = import.meta.env.VITE_ALGOLIA_API_KEY;
export const indexName = import.meta.env.VITE_ALGOLIA_INDEX_NAME;

if (!appId || !apiKey || !indexName) {
  console.error('Algolia credentials are missing in .env file');
}

export const searchClient = algoliasearch(appId, apiKey);
