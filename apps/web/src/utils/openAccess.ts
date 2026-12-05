// openAccess.ts — one switch for the conference period (December 2026).
//
// true  → Medhā runs without any server: no login, no sign-up, no plans or
//         payments, and every game is open to everyone. The games list comes
//         from the built-in catalogue (data/gamesCatalog.ts + gameEntryPaths.ts).
//         Scores are not saved to accounts.
// false → normal Medhā: accounts, subscriptions and the live game list from the API.
//
// To bring logins and subscriptions back, change this to false, rebuild and redeploy.
// No other code was removed; everything is still in place.
export const OPEN_ACCESS = true;
