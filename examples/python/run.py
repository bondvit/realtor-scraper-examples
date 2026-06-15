"""
realtor-scraper — Python example.

    pip install apify-client
    export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
    python run.py

Docs: https://apify.com/bovi/realtor-scraper
"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {   'searchUrls': [   {   'url': 'https://www.realtor.com/realestateandhomes-search/Austin_TX'}],
    'maxResults': 100,
    'status': ['for_sale'],
    'sortType': 'relevant'}

run = client.actor("bovi/realtor-scraper").call(run_input=run_input)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
