import express from 'express'
import cors from 'cors'
import { registerSearchStockRoute } from './stockRoutes.js';

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

registerSearchStockRoute(app);

app.listen(PORT, () => {
	console.log(`Search Symbol Server running at //localhost:${PORT}`);
});