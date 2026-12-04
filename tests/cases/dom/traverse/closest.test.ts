import {describe, expect, test} from "vitest";
import {closest, findFirst} from "../../../../src/dom/traverse";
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

describe("dom/traverse::closest()", () =>
{
	test.each<[string, string, string|null, string|null]>([
		["#element-2-inner-2-inner", "#element-2-inner-2-inner", null, "element-2-inner-2-inner"],
		["#element-2-inner-2-inner", "#element-2-inner-2", null, "element-2-inner-2"],
		["#element-2-inner-2-inner", "#element-2", null, "element-2"],
		["#element-2-inner-2-inner", "#element-2", "#element-2-inner-2", null],
		["#element-3", ".missing", null, null],
		["#element-2-inner-2-inner", "#element-2", "#element-3", "element-2"],
		["#element-2-inner-2-inner", ".missing", "#element-3", null],
	])("closest(%s, %s, %s)", (referenceId, selector, rootElementSelector, expected) =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst(referenceId, fixture);
		const rootElement = rootElementSelector ? findFirst(rootElementSelector, fixture) : null;

		expect(closest(reference, selector, rootElement)?.id ?? null).toBe(expected);
	});

	test("with body", () =>
	{
		const fixture = getFixture(exampleHtml);
		const reference = findFirst("#element-2-inner-2-inner", fixture);

		expect(closest(reference, "body")).toBe(document.body);
		expect(closest(reference, "body", document.documentElement)).toBe(document.body);
	});

	test("element is null", () =>
	{
		expect(closest(null, "body")).toBeNull();
	});
});
