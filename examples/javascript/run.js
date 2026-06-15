/**
 * realtor-scraper — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/realtor-scraper
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "searchUrls": [
        {
            "url": "https://www.realtor.com/realestateandhomes-search/Austin_TX"
        }
    ],
    "maxResults": 100,
    "status": [
        "for_sale"
    ],
    "sortType": "relevant"
};

const run = await client.actor('bovi/realtor-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
