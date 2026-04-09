import yfClass from 'yahoo-finance2';
const yahooFinance = new (yfClass as any)();
yahooFinance.quote('AAPL').then((data: any) => console.log(data.regularMarketPrice)).catch(console.error);
