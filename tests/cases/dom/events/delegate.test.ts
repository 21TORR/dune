import {describe, expect, test, vi} from "vitest";
import {delegate, trigger} from "../../../../src/dom/events";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1" class="_e _e-test _e-first"></div>
	<div id="element-2" class="_e">
		<span id="element-2-inner" class="_e _e-test"></span>
	</div>
	Some text
	<div id="element-3" class="_e"></div>
`;

describe("dom/events::delegate()", () =>
{
	test("basic test", () =>
	{
		const fixture = getFixture(exampleHtml);
		const handler = vi.fn((event: Event, delegateTarget: HTMLElement) => delegateTarget.id);

		delegate(fixture, "._e-test", "click", handler);

		trigger(fixture.querySelector("#element-1"), "click");
		trigger(fixture.querySelector("#element-2"), "click");
		trigger(fixture.querySelector("#element-2-inner"), "click");
		trigger(fixture.querySelector("#element-3"), "click");

		// append new items
		const newElement = document.createElement("div");
		newElement.id = "element-4";
		newElement.classList.add("_e-test");
		fixture.appendChild(newElement);

		const newElement2 = document.createElement("div");
		newElement2.id = "element-5";
		fixture.appendChild(newElement2);

		trigger(newElement2, "click");
		trigger(newElement, "click");

		expect(handler.mock.results.map(result => result.value)).toEqual([
			"element-1",
			"element-2-inner",
			"element-4",
		]);
	});

	test("unregister", () =>
	{
		const fixture = getFixture(exampleHtml);
		const handler = vi.fn();

		const remove = delegate(fixture, "._e-test", "click", handler);
		remove();

		trigger(fixture.querySelector("#element-1"), "click");
		expect(handler).not.toHaveBeenCalled();
	});
});
