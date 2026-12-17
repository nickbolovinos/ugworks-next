import express from 'express'
import cors from 'cors'
import { registerStockTickerRoute } from './stockTickerRoute.js';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

registerStockTickerRoute(app);

app.listen(PORT, () => {
	console.log(`Stock Ticker Server running at //localhost:${PORT}`);
});