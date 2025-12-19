import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const BASE_URL = "https://api.elections.kalshi.com/trade-api/v2/markets";

export async function fetchAllTickers(limitPages = 20): Promise<string[]> {
  console.log("fetch market called");
  let cursor: string | null = null;
  const tickers: string[] = [];

  for (let page = 0; page < limitPages; page++) {
    const url = cursor ? `${BASE_URL}?cursor=${cursor}` : BASE_URL;
    const res = await axios.get<KalshiMarketsResponse>(url);

    const { markets, cursor: nextCursor } = res.data;

    for (const m of markets) {
      if (m.status === "active") {
        tickers.push(m.ticker);
      }
    }
    if (!cursor) break; // no more pages
  }
  return tickers;
}
fetchAllTickers();

export async function fetchTotalVolume() {
  const tickers = await fetchAllTickers();
  const volume: string[] = [];

  tickers.forEach(async (ticker) => {
    const market = await axios.get(`${BASE_URL}/${ticker}`,{
        
    });
    console.log("market", market.data);
  });

}


const Market = () => {
  const query = useQuery;
};

export default Market;
