import {describe, expect, test} from "vitest";
import {toggleClass} from "../../../../src/dom/attrs";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1"></div>
	<div id="element-2"></div>
	<div id="element-3"></div>
`;

const byId = (id: string) => document.getElementById(id)!;

describe("dom/attrs::toggleClass()", () =>
{
	test("basic test", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-1");

		expect(element.classList.contains("test")).toBe(false);

		toggleClass(element, "test", true);
		expect(element.classList.contains("test")).toBe(true);

		toggleClass(element, "test", true);
		expect(element.classList.contains("test")).toBe(true);

		toggleClass(element, "test", false);
		expect(element.classList.contains("test")).toBe(false);

		toggleClass(element, "test", false);
		expect(element.classList.contains("test")).toBe(false);
	});

	test("multiple elements", () =>
	{
		getFixture(exampleHtml);
		const elements = [byId("element-1"), byId("element-2"), byId("element-3")];
		const [element1, element2, element3] = elements;

		element2!.classList.add("to-add");
		element3!.classList.add("to-remove");

		// check proper setup
		expect(elements.map(element => element.classList.contains("to-add"))).toEqual([false, true, false]);
		expect(elements.map(element => element.classList.contains("to-remove"))).toEqual([false, false, true]);

		toggleClass(elements, "to-add", true);
		toggleClass(elements, "to-remove", false);

		expect(element1!.className).toBe("to-add");
		expect(element2!.className).toBe("to-add");
		expect(element3!.className).toBe("to-add");
	});

	test("multiple classes", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-1");

		expect(element.className).toBe("");

		toggleClass(element, ["test", "test2", "test3"], true);
		expect([...element.classList]).toEqual(["test", "test2", "test3"]);

		toggleClass(element, ["test", "test2", "test3"], false);
		expect(element.className).toBe("");
	});
});
