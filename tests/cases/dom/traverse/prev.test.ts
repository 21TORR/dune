import {describe, expect, test} from "vitest";
import {findFirst, prev} from "../../../../src/dom/traverse";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1"></div>
	<div id="element-2" class="match">
		<span id="element-2-inner"></span>
	</div>
	Some text
	<div id="element-3"></div>
`;

describe("dom/traverse::prev()", () =>
{
	test.each<[string, string|null|undefined, string[]]>([
		["#element-1", undefined, []],
		["#element-1", null, []],
		["#element-1", "test", []],
		["#element-3", undefined, ["element-2", "element-1"]],
		["#element-3", ".missing", []],
		["#element-3", ".match", ["element-2"]],
		["#element-2-inner", undefined, []],
	])("prev(%s, %s)", (referenceId, selector, expected) =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst(referenceId, fixture)!;

		expect(prev(reference, selector).map(element => element.id)).toEqual(expected);
	});
});
