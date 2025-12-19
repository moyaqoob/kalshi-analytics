import { fetchAllTickers, fetchTotalVolume } from "../analytics/market";

export default async function Home() {
  const data = await fetchTotalVolume();
  console.log("data",data)
  return (
    <div className="text-2xl items-center">
      Analytics dashboard
    </div>
  );
}
