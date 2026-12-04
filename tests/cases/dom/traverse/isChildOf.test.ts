import {describe, expect, test} from "vitest";
import {findFirst, isChildOf} from "../../../../src/dom/traverse";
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

describe("dom/traverse::isChildOf()", () =>
{
	test.each<[boolean, string, string]>([
		[true, "#element-2-inner-2-inner", "#element-2-inner-2-inner"],
		[true, "#element-2-inner-2-inner", "#element-2-inner-2"],
		[true, "#element-2-inner-2-inner", "#element-2"],
		[false, "#element-2", "#element-2-inner-2-inner"],
		[false, "#element-2-inner-2-inner", "#element-3"],
	])("%s: %s in %s", (expected, referenceId, parentId) =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst(referenceId, fixture)!;
		const parent = findFirst(parentId, fixture)!;

		expect(isChildOf(parent, reference)).toBe(expected);
	});

	test("with body", () =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst("#element-2-inner-2-inner", fixture)!;

		expect(isChildOf(document.body, reference)).toBe(true);
		expect(isChildOf(document.documentElement, reference)).toBe(true);
	});
});
