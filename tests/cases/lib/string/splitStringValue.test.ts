import {describe, expect, test} from "vitest";
import {splitStringValue} from "../../../../src/lib/string";

describe("lib/string::splitStringValue()", () =>
{
	test.each<[string|string[]|null, string[]]>([
		["", []],
		[null, []],
		[[], []],
		["test", ["test"]],
		["  test  ", ["test"]],
		["a b", ["a", "b"]],
		["  a   b   ", ["a", "b"]],
		[["a", "b"], ["a", "b"]],
	])("splitStringValue(%j)", (value, expected) =>
	{
		expect(splitStringValue(value)).toEqual(expected);
	});
});
