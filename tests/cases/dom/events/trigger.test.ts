import {describe, expect, test, vi} from "vitest";
import {trigger} from "../../../../src/dom/events";
import {getFixture} from "../../../fixture";

const exampleHtml = `
	<div id="element-1" class="_e _e-test _e-first"></div>
	<div id="element-2" class="_e">
		<span id="element-2-inner" class="_e _e-test"></span>
	</div>
	Some text
	<div id="element-3" class="_e"></div>
`;

const byId = (id: string) => document.getElementById(id)!;

// these tests may not use internals, so that we know that triggering works in any case
describe("dom/events::trigger()", () =>
{
	test("triggering an event works + null-support", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-2");
		const handler = vi.fn();

		// triggering before should do nothing
		trigger(element, "click");
		element.addEventListener("click", handler, false);

		trigger(element, "click");
		expect(() => trigger(null, "click")).not.toThrow();

		expect(handler).toHaveBeenCalledOnce();
	});

	test("data support", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-2");
		const data = {o: "hai"};
		const handler = vi.fn();

		element.addEventListener("click", handler, false);
		trigger(element, "click", data);

		expect(handler).toHaveBeenCalledOnce();
		const event = handler.mock.calls[0]![0] as CustomEvent;
		expect(event).toBeInstanceOf(CustomEvent);
		expect(event.detail).toBe(data);
		expect(event.cancelable).toBe(true);
	});

	test("bubbling works", () =>
	{
		getFixture(exampleHtml);
		const handler = vi.fn();

		byId("element-2").addEventListener("click", handler, false);
		trigger(byId("element-2-inner"), "click");

		expect(handler).toHaveBeenCalledOnce();
	});
});
