/*
 * Stores and branches. These are samples.
 *
 * Replace `address` and `mapsQuery` with each real address when confirmed.
 * `mapsQuery` is what Google Maps routes to when a visitor taps Directions,
 * so a full address (or "Ashritha Supermarket, <area>, <city>") works best.
 */
export type Place = { name: string; address: string; mapsQuery: string };

export const STORES: Place[] = [
  { name: "Demo Market A", address: "Address to be supplied", mapsQuery: "Ashritha Supermarket" },
  { name: "Demo Market B", address: "Address to be supplied", mapsQuery: "Ashritha Supermarket" },
  { name: "Demo Market C", address: "Address to be supplied", mapsQuery: "Ashritha Supermarket" },
];

export const BRANCHES: Place[] = [
  { name: "Demo Branch 1", address: "Address to be supplied", mapsQuery: "Ashritha Chit Funds" },
  { name: "Demo Branch 2", address: "Address to be supplied", mapsQuery: "Ashritha Chit Funds" },
];

export const STORE_HOURS_TEXT = "7:00 AM to 10:00 PM, every day";
export const BRANCH_HOURS_TEXT = "Monday to Saturday, 10:00 AM to 6:00 PM";

export const directionsUrl = (place: Place) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.mapsQuery)}`;
