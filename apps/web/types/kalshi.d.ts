interface KalshiRawMarket{
    ticker:string,
    lastPrice:string
    previousPrice:string
    openInterest:string
    volumeTotal:string
    volume24h:string
    lastUpdated?:string
    status?:string
}

type KalshiMarketsResponse = {
  markets: KalshiRawMarket[];
  cursor?: string;
};
