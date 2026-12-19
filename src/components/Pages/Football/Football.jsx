
import React, { useState, useEffect } from "react";

const STORAGE_KEY = "footballMatches";

const initialTeams = [
  { id: 1, name: "Budhwa Super Kings" },
  { id: 2, name: "Babban Devils" },
  { id: 3, name: "Golu Knight Riders" },
];

const initialMatches = [
  {
    id: 1,
    team1: 1,
    team2: 2,
    goals1: 0,
    goals2: 0,
    completed: false,
  },
  {
    id: 2,
    team1: 1,
    team2: 3,
    goals1: 0,
    goals2: 0,
    completed: false,
  },
  {
    id: 3,
    team1: 2,
    team2: 3,
    goals1: 0,
    goals2: 0,
    completed: false,
  },
];

const Football = () => {
  const [teams] = useState(initialTeams);

  // Load saved matches from localStorage
  const [matches, setMatches] = useState(() => {
    try {
      const savedMatches = localStorage.getItem(STORAGE_KEY);

      return savedMatches
        ? JSON.parse(savedMatches)
        : initialMatches;
    } catch (error) {
      console.error("Error loading matches:", error);
      return initialMatches;
    }
  });

  const [matchId, setMatchId] = useState("");
  const [goals1, setGoals1] = useState("");
  const [goals2, setGoals2] = useState("");
  const [message, setMessage] = useState("");

  // Automatically save matches in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(matches)
      );
    } catch (error) {
      console.error("Error saving matches:", error);
      setMessage("Unable to save results in browser storage.");
    }
  }, [matches]);

  // Get team name by ID
  const getTeamName = (id) => {
    return teams.find((team) => team.id === id)?.name;
  };

  // Selected match
  const selectedMatch = matches.find(
    (match) => match.id === Number(matchId)
  );

  // Handle match selection
  const handleMatchChange = (e) => {
    const id = e.target.value;

    setMatchId(id);
    setMessage("");

    const match = matches.find(
      (match) => match.id === Number(id)
    );

    setGoals1(match?.goals1 ?? "");
    setGoals2(match?.goals2 ?? "");
  };

  // Save or update match result
  const saveResult = (e) => {
    e.preventDefault();

    const score1 = Number(goals1);
    const score2 = Number(goals2);

    if (
      !selectedMatch ||
      goals1 === "" ||
      goals2 === "" ||
      !Number.isInteger(score1) ||
      !Number.isInteger(score2) ||
      score1 < 0 ||
      score2 < 0
    ) {
      setMessage("Please enter a valid match result.");
      return;
    }

    setMatches((previousMatches) =>
      previousMatches.map((match) =>
        match.id === Number(matchId)
          ? {
              ...match,
              goals1: score1,
              goals2: score2,
              completed: true,
            }
          : match
      )
    );

    setMatchId("");
    setGoals1("");
    setGoals2("");

    setMessage("Match result updated successfully!");
  };

  // Reset entire tournament
  const resetTournament = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all match results?"
    );

    if (!confirmed) return;

    setMatches(
      initialMatches.map((match) => ({ ...match }))
    );

    setMatchId("");
    setGoals1("");
    setGoals2("");

    setMessage("Tournament reset successfully!");
  };

  // Calculate points table automatically
  const pointsTable = teams
    .map((team) => {
      let played = 0;
      let won = 0;
      let drawn = 0;
      let lost = 0;
      let goalsFor = 0;
      let goalsAgainst = 0;
      let points = 0;

      matches
        .filter(
          (match) =>
            match.completed &&
            (match.team1 === team.id ||
              match.team2 === team.id)
        )
        .forEach((match) => {
          played++;

          const myGoals =
            match.team1 === team.id
              ? match.goals1
              : match.goals2;

          const opponentGoals =
            match.team1 === team.id
              ? match.goals2
              : match.goals1;

          goalsFor += myGoals;
          goalsAgainst += opponentGoals;

          if (myGoals > opponentGoals) {
            won++;
            points += 3;
          } else if (myGoals === opponentGoals) {
            drawn++;
            points += 1;
          } else {
            lost++;
          }
        });

      return {
        ...team,
        played,
        won,
        drawn,
        lost,
        goalsFor,
        goalsAgainst,
        goalDifference: goalsFor - goalsAgainst,
        points,
      };
    })
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.goalDifference - a.goalDifference ||
        b.goalsFor - a.goalsFor
    );

  // Tournament statistics
  const completedMatches = matches.filter(
    (match) => match.completed
  ).length;

  const pendingMatches =
    matches.length - completedMatches;

  const totalGoals = matches
    .filter((match) => match.completed)
    .reduce(
      (total, match) =>
        total + match.goals1 + match.goals2,
      0
    );

  const tournamentCompleted =
    matches.length > 0 &&
    matches.every((match) => match.completed);

  const winner = pointsTable[0];

  // Check whether multiple teams are tied for first
  const jointLeaders = pointsTable.filter(
    (team) =>
      team.points === winner.points &&
      team.goalDifference === winner.goalDifference &&
      team.goalsFor === winner.goalsFor
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="max-w-6xl mx-auto space-y-6">

        {/* Tournament Header */}

        <div className="bg-gradient-to-r from-green-900 to-green-600 text-white rounded-2xl p-6 md:p-8 shadow-lg">

          <h1 className="text-3xl md:text-4xl font-bold">
            ⚽Tower Maidan Football Arena
          </h1>

          <p className="text-green-100 mt-2 text-lg">
            Hurhuri Football One Day League
          </p>

          <p className="text-green-200 mt-2 text-sm">
            Manage teams, match results and tournament
            standings in one place.
          </p>

          <div className="mt-5">
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
              {tournamentCompleted
                ? "🏆 Tournament Completed"
                : "⚽ Tournament In Progress"}
            </span>
          </div>

        </div>

        {/* Summary Cards */}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">

          <div className="bg-white rounded-xl p-4 shadow text-center">
            <div className="text-3xl">👥</div>
            <p className="text-gray-500 mt-2">Teams</p>
            <h2 className="text-3xl font-bold text-blue-600">
              {teams.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-4 shadow text-center">
            <div className="text-3xl">⚽</div>
            <p className="text-gray-500 mt-2">Matches</p>
            <h2 className="text-3xl font-bold text-purple-600">
              {matches.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-4 shadow text-center">
            <div className="text-3xl">✅</div>
            <p className="text-gray-500 mt-2">Completed</p>
            <h2 className="text-3xl font-bold text-green-600">
              {completedMatches}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-4 shadow text-center">
            <div className="text-3xl">⏳</div>
            <p className="text-gray-500 mt-2">Pending</p>
            <h2 className="text-3xl font-bold text-orange-500">
              {pendingMatches}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-4 shadow text-center col-span-2 md:col-span-1">
            <div className="text-3xl">🥅</div>
            <p className="text-gray-500 mt-2">Total Goals</p>
            <h2 className="text-3xl font-bold text-red-600">
              {totalGoals}
            </h2>
          </div>

        </div>

        {/* Tournament Winner */}

        {tournamentCompleted && (

          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl p-8 text-center shadow-lg">

            <div className="text-6xl mb-4">🏆</div>

            <h2 className="text-2xl font-bold text-white">
              {jointLeaders.length === 1
                ? "Tournament Champion"
                : "Tournament Tie"}
            </h2>

            <h1 className="text-3xl md:text-4xl font-bold text-white mt-3">
              {jointLeaders
                .map((team) => team.name)
                .join(" / ")}
            </h1>

            <p className="text-white mt-3">
              {winner.points} Points | {winner.won} Wins
            </p>

            <p className="text-white mt-3">
              {jointLeaders.length === 1
                ? "Congratulations to the winning team! 🎉"
                : "A further tie-breaker is required."}
            </p>

          </div>

        )}

        {/* Match Fixtures */}

        <div className="bg-white rounded-2xl p-5 md:p-6 shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            ⚽ Match Fixtures & Results
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

            {matches.map((match) => (

              <div
                key={match.id}
                className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
              >

                <div className="flex justify-between items-center mb-5">

                  <span className="text-sm font-medium text-gray-500">
                    Match {match.id}
                  </span>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      match.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {match.completed
                      ? "Full Time"
                      : "Upcoming"}
                  </span>

                </div>

                <div className="grid grid-cols-3 items-center text-center">

                  <div>
                    <div className="text-4xl mb-2">🛡️</div>

                    <p className="font-semibold text-sm">
                      {getTeamName(match.team1)}
                    </p>
                  </div>

                  <div className="text-3xl font-bold text-gray-800">
                    {match.goals1} : {match.goals2}
                  </div>

                  <div>
                    <div className="text-4xl mb-2">🛡️</div>

                    <p className="font-semibold text-sm">
                      {getTeamName(match.team2)}
                    </p>
                  </div>

                </div>

                {/* Match Winner */}

                {match.completed && (

                  <div className="mt-5 text-center bg-gray-50 rounded-lg p-2">

                    <p className="text-sm font-semibold text-green-700">

                      {match.goals1 > match.goals2
                        ? `${getTeamName(match.team1)} Won`
                        : match.goals2 > match.goals1
                        ? `${getTeamName(match.team2)} Won`
                        : "Match Drawn"}

                    </p>

                  </div>

                )}

              </div>

            ))}

          </div>

        </div>

        {/* Points Table */}

        <div className="bg-white rounded-2xl p-5 md:p-6 shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            🏆 Points Table
          </h2>

          <div className="overflow-x-auto rounded-lg">

            <table className="w-full text-sm text-center whitespace-nowrap">

              <thead className="bg-green-800 text-white">

                <tr>
                  {[
                    "#",
                    "Team",
                    "P",
                    "W",
                    "D",
                    "L",
                    "GF",
                    "GA",
                    "GD",
                    "Pts",
                  ].map((heading) => (

                    <th key={heading} className="p-3">
                      {heading}
                    </th>

                  ))}
                </tr>

              </thead>

              <tbody>

                {pointsTable.map((team, index) => (

                  <tr
                    key={team.id}
                    className={`border-b border-gray-200 ${
                      index === 0 && completedMatches > 0
                        ? "bg-green-50"
                        : "hover:bg-gray-50"
                    }`}
                  >

                    <td className="p-3 font-bold">
                      {index + 1}
                    </td>

                    <td className="p-3 font-semibold text-left">
                      {team.name}
                    </td>

                    <td className="p-3">{team.played}</td>
                    <td className="p-3">{team.won}</td>
                    <td className="p-3">{team.drawn}</td>
                    <td className="p-3">{team.lost}</td>
                    <td className="p-3">{team.goalsFor}</td>
                    <td className="p-3">{team.goalsAgainst}</td>

                    <td
                      className={`p-3 font-medium ${
                        team.goalDifference > 0
                          ? "text-green-600"
                          : team.goalDifference < 0
                          ? "text-red-600"
                          : "text-gray-600"
                      }`}
                    >
                      {team.goalDifference > 0
                        ? `+${team.goalDifference}`
                        : team.goalDifference}
                    </td>

                    <td className="p-3 font-bold text-green-700">
                      {team.points}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <p className="text-xs text-gray-500 mt-4">
            Win = 3 points | Draw = 1 point | Loss = 0 points
          </p>

        </div>

        {/* Update Match Result */}

        <div className="bg-white rounded-2xl p-5 md:p-6 shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            📝 Update Match Result
          </h2>

          {message && (

            <div
              role="status"
              className="bg-blue-50 text-blue-700 border border-blue-200 rounded-lg p-3 mb-4"
            >
              {message}
            </div>

          )}

          <form onSubmit={saveResult} className="space-y-5">

            {/* Select Match */}

            <div>

              <label className="block font-medium text-gray-700 mb-2">
                Select Match
              </label>

              <select
                required
                value={matchId}
                onChange={handleMatchChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              >

                <option value="">
                  -- Select Match --
                </option>

                {matches.map((match) => (

                  <option key={match.id} value={match.id}>

                    Match {match.id}:{" "}
                    {getTeamName(match.team1)} vs{" "}
                    {getTeamName(match.team2)}

                    {match.completed
                      ? " (Completed)"
                      : " (Upcoming)"}

                  </option>

                ))}

              </select>

            </div>

            {/* Score Inputs */}

            {selectedMatch && (

              <div className="grid grid-cols-2 gap-4">

                {/* Team 1 */}

                <div className="bg-gray-50 rounded-xl p-4 text-center">

                  <div className="text-4xl mb-3">🛡️</div>

                  <label className="block font-semibold text-gray-700 mb-4">
                    {getTeamName(selectedMatch.team1)}
                  </label>

                  <div className="flex justify-center items-center gap-2">

                    <button
                      type="button"
                      onClick={() =>
                        setGoals1((previous) =>
                          Math.max(0, Number(previous) - 1)
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 text-white w-10 h-10 rounded-lg text-xl font-bold"
                    >
                      −
                    </button>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={goals1}
                      onChange={(e) =>
                        setGoals1(e.target.value)
                      }
                      className="w-16 border rounded-lg p-2 text-center text-xl font-bold"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setGoals1((previous) =>
                          Number(previous) + 1
                        )
                      }
                      className="bg-green-600 hover:bg-green-700 text-white w-10 h-10 rounded-lg text-xl font-bold"
                    >
                      +
                    </button>

                  </div>

                </div>

                {/* Team 2 */}

                <div className="bg-gray-50 rounded-xl p-4 text-center">

                  <div className="text-4xl mb-3">🛡️</div>

                  <label className="block font-semibold text-gray-700 mb-4">
                    {getTeamName(selectedMatch.team2)}
                  </label>

                  <div className="flex justify-center items-center gap-2">

                    <button
                      type="button"
                      onClick={() =>
                        setGoals2((previous) =>
                          Math.max(0, Number(previous) - 1)
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 text-white w-10 h-10 rounded-lg text-xl font-bold"
                    >
                      −
                    </button>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={goals2}
                      onChange={(e) =>
                        setGoals2(e.target.value)
                      }
                      className="w-16 border rounded-lg p-2 text-center text-xl font-bold"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setGoals2((previous) =>
                          Number(previous) + 1
                        )
                      }
                      className="bg-green-600 hover:bg-green-700 text-white w-10 h-10 rounded-lg text-xl font-bold"
                    >
                      +
                    </button>

                  </div>

                </div>

              </div>

            )}

            <button
              type="submit"
              disabled={!selectedMatch}
              className="w-full bg-green-700 hover:bg-green-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
            >
              {selectedMatch?.completed
                ? "Update Match Result"
                : "Save Match Result"}
            </button>

          </form>

        </div>

        {/* Tournament Rules */}

        <div className="bg-white rounded-2xl p-6 shadow">

          <h2 className="text-xl font-bold mb-4">
            📋 Tournament Rules
          </h2>

          <ul className="space-y-2 text-gray-600 text-sm">
            <li>✓ Each team plays against every other team.</li>
            <li>✓ Winning team receives 3 points.</li>
            <li>✓ A draw gives 1 point to each team.</li>
            <li>✓ Losing team receives 0 points.</li>
            <li>✓ Highest points determine the winner.</li>
            <li>✓ Goal difference is the first tie-breaker.</li>
            <li>✓ Goals scored is the second tie-breaker.</li>
          </ul>

        </div>

        {/* Reset Tournament */}

        <div className="bg-white rounded-2xl p-6 shadow">

          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Tournament Settings
          </h2>

          <p className="text-gray-500 text-sm mb-4">
            Reset all match scores and start a new tournament.
          </p>

          <button
            type="button"
            onClick={resetTournament}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Reset Tournament
          </button>

        </div>

        {/* Footer */}

        <div className="text-center py-5">

          <p className="text-sm text-gray-500">
            Match results are automatically stored in your browser.
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Football Arena © {new Date().getFullYear()}
          </p>

          <p className="text-sm text-green-700 mt-1 font-medium">
            Built for the love of football ⚽
          </p>

        </div>

      </div>

    </div>
  );
};

export default Football;
