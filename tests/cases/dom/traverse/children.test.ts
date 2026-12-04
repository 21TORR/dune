import {describe, expect, test} from "vitest";
import {children, findFirst} from "../../../../src/dom/traverse";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1"></div>
	<div id="element-2" class="match">
		<span id="element-2-inner">
			<span id="element-2-inner-inner"></span>
		</span>
		<span id="element-2-inner-2" class="filter">
			<span id="element-2-inner-2-inner"></span>
		</span>
	</div>
	Some text
	<div id="element-3"></div>
`;

describe("dom/traverse::children()", () =>
{
	test.each<[string, string|null|undefined, string[]]>([
		["#element-1", undefined, []],
		["#element-1", null, []],
		["#element-1", "test", []],
		["#element-2", undefined, ["element-2-inner", "element-2-inner-2"]],
		["#element-2", ".filter", ["element-2-inner-2"]],
		["#element-2", ".missing", []],
		["#element-2-inner-inner", ".match", []],
		["#element-2-inner", undefined, ["element-2-inner-inner"]],
	])("children(%s, %s)", (referenceId, selector, expected) =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst(referenceId, fixture)!;

		expect(children(reference, selector).map(element => element.id)).toEqual(expected);
	});
});
