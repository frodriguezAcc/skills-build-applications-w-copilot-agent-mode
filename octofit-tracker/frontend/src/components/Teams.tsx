import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Team = { name: string; members: string[] };
type TeamsResponse = { teams: Team[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getJson<TeamsResponse>('/api/teams')
      .then((response) => setTeams(response.teams))
      .catch(() => setError(true));
  }, []);

  return (
    <section className="card">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        {teams === null && !error && <p role="status">Loading teams...</p>}
        {error && <p role="alert">Unable to load teams.</p>}
        {teams?.length === 0 && <p>No teams</p>}
        {teams && teams.length > 0 && (
          <ul>
            {teams.map((team, index) => (
              <li key={`${team.name}-${index}`}>
                <strong>{team.name}</strong>
                {team.members.length > 0 && <> — Members: {team.members.join(', ')}</>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
