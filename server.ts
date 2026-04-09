import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import YahooFinanceClass from "yahoo-finance2";
const yahooFinance = new (YahooFinanceClass as any)();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/market-data", async (req, res) => {
    try {
      const symbols = (req.query.symbols as string || "AAPL,MSFT,GOOGL,AMZN,TSLA,SPY,AGG,GLD").split(",");
      const data = await Promise.all(
        symbols.map(async (symbol) => {
          try {
            const quote: any = await yahooFinance.quote(symbol);
            return {
              symbol,
              price: quote.regularMarketPrice,
              change: quote.regularMarketChangePercent,
              name: quote.shortName,
              marketCap: quote.marketCap,
              pe: quote.trailingPE,
            };
          } catch (e) {
            return { symbol, error: "Failed to fetch" };
          }
        })
      );
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/historical", async (req, res) => {
    try {
      const symbol = req.query.symbol as string || "SPY";
      const period1 = req.query.from as string || "2023-01-01";
      const queryOptions = { period1 };
      const result = await yahooFinance.historical(symbol, queryOptions);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch historical data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
