const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { strToU8, zipSync } = require("fflate");
const {
  getRouteVariants,
  getVariantTimetable,
  loadGtfs,
} = require("../dist/gtfs.cjs");

function archiveDirectory(directory) {
  const files = Object.fromEntries(
    fs.readdirSync(directory)
      .filter((name) => name.endsWith(".txt"))
      .map((name) => [name, fs.readFileSync(path.join(directory, name), "utf8")]),
  );
  return zipSync(Object.fromEntries(
    Object.entries(files).map(([name, text]) => [name, strToU8(text)]),
  ));
}

test("whole week combines single-day trips and extra trips at overlapping times", () => {
  const feed = loadGtfs(archiveDirectory(path.join(__dirname, "testfiles", "whole-week-multiple-trips")));
  const variant = getRouteVariants(feed, "R1").variants[0];
  const timetable = getVariantTimetable(feed, variant)[0];

  assert.deepEqual(timetable.popularDays, [[1], [2, 3, 4, 5, 6, 7]]);
  assert.deepEqual(timetable.rows.find(({ hour }) => hour === 7)?.departures, [
    {
      minute: 10,
      days: [1, 2, 3, 4, 5, 6, 7],
      tripIds: ["M1", "T1", "W1", "H1", "F1", "SA1", "SU1"],
      multipleTrips: false,
    },
    {
      minute: 40,
      days: [1, 2, 3, 4, 5],
      tripIds: ["EA1", "EA2"],
      multipleTrips: true,
    },
  ]);
  assert.deepEqual(timetable.rows.find(({ hour }) => hour === 8)?.departures, [{
    minute: 10,
    days: [1, 6, 7],
    tripIds: ["EW1", "EM1", "EM2"],
    multipleTrips: true,
  }]);
});
