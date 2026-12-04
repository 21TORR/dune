import {describe, expect, test, vi} from "vitest";
import {safeParseJson} from "../../../src/json";

describe("json::safeParseJson()", () =>
{
	test.each<[unknown, unknown]>([
		[null, null],
		[undefined, null],
		["", null],
		["    ", null],
		['{"a": true}', {a: true}],
		['  {"a": true}  ', {a: true}],
		["invalid", null],
		[213, null],
		[true, null],
		[false, null],
	])("safeParseJson(%j)", (value, expected) =>
	{
		// invalid JSON logs an error, which shouldn't clutter the test output
		vi.spyOn(console, "error").mockImplementation(() => undefined);

		expect(safeParseJson(value as string)).toEqual(expected);
	});
});
