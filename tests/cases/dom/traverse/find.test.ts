import {describe, expect, test} from "vitest";
import {find, findFirst} from "../../../../src/dom/traverse";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1" class="_e _e-test _e-first"></div>
	<div id="element-2" class="_e">
		<span id="element-2-inner" class="_e _e-test"></span>
	</div>
	Some text
	<div id="element-3" class="_e"></div>
`;

describe("dom/traverse::find() + ::findFirst()", () =>
{
	test.each<[string, string[]]>([
		["._e-first", ["element-1"]],
		["span", ["element-2-inner"]],
		[".missing", []],
		["._e", ["element-1", "element-2", "element-2-inner", "element-3"]],
	])("find(%s)", (selector, expected) =>
	{
		const fixture = getFixture(exampleHtml);
		const elements = find(selector, fixture);

		expect(elements.map(element => element.id)).toEqual(expected);
		expect(findFirst(selector, fixture)).toBe(elements[0] ?? null);
	});

	test("local context", () =>
	{
		getFixture(exampleHtml);
		const context = document.getElementById("element-2")!;
		const elements = find("._e", context);

		expect(elements.map(element => element.id)).toEqual(["element-2-inner"]);
		expect(findFirst("._e", context)).toBe(elements[0]);
	});

	test("defaults to the document", () =>
	{
		getFixture(exampleHtml);

		expect(find("#element-3")).toEqual([document.getElementById("element-3")]);
		expect(findFirst("#element-3")).toBe(document.getElementById("element-3"));
	});
});
