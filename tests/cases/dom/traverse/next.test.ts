import {describe, expect, test} from "vitest";
import {findFirst, next} from "../../../../src/dom/traverse";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1"></div>
	<div id="element-2" class="match">
		<span id="element-2-inner"></span>
	</div>
	Some text
	<div id="element-3"></div>
`;

describe("dom/traverse::next()", () =>
{
	test.each<[string, string|null|undefined, string[]]>([
		["#element-1", undefined, ["element-2", "element-3"]],
		["#element-1", null, ["element-2", "element-3"]],
		["#element-1", "test", []],
		["#element-3", undefined, []],
		["#element-1", ".missing", []],
		["#element-1", ".match", ["element-2"]],
		["#element-2-inner", undefined, []],
	])("next(%s, %s)", (referenceId, selector, expected) =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst(referenceId, fixture)!;

		expect(next(reference, selector).map(element => element.id)).toEqual(expected);
	});
});
