import {describe, expect, test, vi} from "vitest";
import {once, trigger} from "../../../../src/dom/events";
import {getFixture} from "../../../fixture";

const exampleHtml = `<div id="element"></div>`;

describe("dom/events::once()", () =>
{
	test("basic test", () =>
	{
		getFixture(exampleHtml);
		const element = document.getElementById("element")!;
		const handler = vi.fn();

		// triggering before should do nothing
		trigger(element, "click");

		once(element, "click", handler);

		trigger(element, "click");
		trigger(element, "click");

		expect(handler).toHaveBeenCalledOnce();
	});

	test("manual remove", () =>
	{
		getFixture(exampleHtml);
		const element = document.getElementById("element")!;
		const handler = vi.fn();

		const remove = once(element, "click", handler);
		remove();

		trigger(element, "click");

		expect(handler).not.toHaveBeenCalled();
	});

	test("element is null", () =>
	{
		const remove = once(null, "click", vi.fn());

		expect(() => remove()).not.toThrow();
	});
});
