const team1 = {
  name: "Warriors",
  wins: 45,
  losses: 20
};

const team2 = {...team1};
team2.wins = 50;
team2.losses = 15;

/* 
Part A: What will team1.wins and team1.losses be after this code runs? Write your prediction as a comment below:

- Prediction: team1.wins and team1.losses will be 50 and 15, respectively. This is because, const team2 is receiving the reference from team1. Therefore, team1 and team2 share the same reference and any updates on team2 will also update team1.

Part B: Fix the code so that team2 is a TRUE COPY of team1. After making your fix, changing team2 should NOT affect team1.
Part C: Verify your fix by logging both team1.wins (should still be 45) and team2.wins (should be 50)
*/
console.log(team1.wins);
console.log(team2.wins);
