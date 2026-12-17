import axios from 'axios';

export function registerStockTickerRoute(app) {
	app.post('/api/stockticker', async (req, res) => {
		const symbol = String(req.body?.symbol ?? '').trim().toUpperCase();
		const asset = String(req.body?.asset ?? 'stocks').trim().toLowerCase();

		if (!symbol) {
			return res.status(400).json({ message: 'A stock symbol is required.' });
		}

		// Example URL - https://api.nasdaq.com/api/quote/AAPL/info?assetclass=stocks
		const apiURL = `https://api.nasdaq.com/api/quote/${encodeURIComponent(symbol)}/info?assetclass=${encodeURIComponent(asset)}`;

		try {
			const response = await axios.get(apiURL, {
				timeout: 10000,
				headers: {
					'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36',
					'Accept': 'application/json, text/plain, */*',
					'Accept-Language': 'en-US,en;q=0.9',
					'Origin': 'https://www.nasdaq.com',
					'Referer': `https://www.nasdaq.com/market-activity/stocks/${symbol.toLowerCase()}`,
					'Sec-Fetch-Dest': 'empty',
					'Sec-Fetch-Mode': 'cors',
					'Sec-Fetch-Site': 'same-site',
				},
			});

			res.json(response.data);
		} catch (error) {
			console.error(`Error fetching stock data for ${symbol}:`, error.message);
			const message = error.code === 'ECONNABORTED' ? 'Nasdaq request timed out.' : 'Nasdaq request failed.';
			res.status(502).json({ message });
		}
	});
}