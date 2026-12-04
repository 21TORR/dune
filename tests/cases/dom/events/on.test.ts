import {describe, expect, test, vi} from "vitest";
import {on, trigger} from "../../../../src/dom/events";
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

describe("dom/events::on()", () =>
{
	test("basic test", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-2");
		const steps: string[] = [];

		// triggering before should do nothing
		trigger(element, "click");

		on(element, "click", () => steps.push("event matched"));
		on(element, "custom:event", () => steps.push("custom event matched"));
		on(null, "click", () => steps.push("should not happen"));

		trigger(element, "click");
		trigger(element, "custom:event");
		trigger(element, "custom:event:unregistered");

		expect(steps).toEqual(["event matched", "custom event matched"]);
	});

	test("registering multiple events on multiple elements", () =>
	{
		getFixture(exampleHtml);
		const element2 = byId("element-2");
		const element3 = byId("element-3");
		const steps: string[] = [];

		on(
			[element2, element3, null],
			["click", "custom:event"],
			event => steps.push(`event '${event.type}' matched on '${(event.target as Element).id}'`),
		);

		trigger(element2, "click");
		trigger(element2, "custom:event");
		trigger(element3, "click");
		trigger(element3, "custom:event");
		trigger(element2, "custom:event:unregistered");
		trigger(element3, "custom:event:unregistered");

		expect(steps).toEqual([
			"event 'click' matched on 'element-2'",
			"event 'custom:event' matched on 'element-2'",
			"event 'click' matched on 'element-3'",
			"event 'custom:event' matched on 'element-3'",
		]);
	});

	test("space separated event names", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-2");
		const handler = vi.fn();

		on(element, "custom:a custom:b", handler);

		trigger(element, "custom:a");
		trigger(element, "custom:b");

		expect(handler).toHaveBeenCalledTimes(2);
	});

	test("data support", () =>
	{
		getFixture(exampleHtml);
		const element = byId("element-2");
		const data = {o: "hai"};
		const handler = vi.fn((event: CustomEvent) => event.detail);

		on(element, "click", handler);
		trigger(element, "click", data);

		expect(handler).toHaveBeenCalledOnce();
		expect(handler).toHaveReturnedWith(data);
	});

	test("bubbling works", () =>
	{
		getFixture(exampleHtml);
		const handler = vi.fn();

		on(byId("element-2"), "click", handler);
		trigger(byId("element-2-inner"), "click");

		expect(handler).toHaveBeenCalledOnce();
	});
});
