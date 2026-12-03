import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Ranking = { teamName: string; totalPoints: number; rank: number };
type LeaderboardResponse = { leaderboard: Ranking[] };

export default function Leaderboard() {
  const [rankings, setRankings] = useState<Ranking[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getJson<LeaderboardResponse>('/api/leaderboard')
      .then((response) => setRankings(response.leaderboard))
      .catch(() => setError(true));
  }, []);

  return (
    <section className="card">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        {rankings === null && !error && <p role="status">Loading leaderboard...</p>}
        {error && <p role="alert">Unable to load leaderboard.</p>}
        {rankings?.length === 0 && <p>No rankings</p>}
        {rankings && rankings.length > 0 && (
          <ol>
            {rankings.map((ranking, index) => (
              <li key={`${ranking.teamName}-${index}`}>
                {ranking.teamName}: {ranking.totalPoints} points (rank {ranking.rank})
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
