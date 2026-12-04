import React from "react";
import {describe, expect, test, vi} from "vitest";
import {mountJsx} from "../../../src/react/mount";
import {findFirst} from "../../../src/dom/traverse";
import {getFixture} from "../../fixture";

// React renders asynchronously, so the DOM checks need to wait for it
describe("mount::mountJsx()", () =>
{
	test("basics", async () =>
	{
		const fixture = getFixture(`<div class="base"></div>`);
		const TestComponent = () => <div className="from-jsx">Test</div>;

		mountJsx(fixture.firstElementChild as HTMLElement, TestComponent);

		// the element is replaced
		expect(findFirst(".base", fixture)).toBeNull();
		await expect.poll(() => findFirst(".from-jsx", fixture)).not.toBeNull();
		expect(fixture.childElementCount).toBe(1);
	});

	test("mount with selector", async () =>
	{
		const fixture = getFixture(`<div class="base"><div class="target"></div></div>`);
		const TestComponent = () => <div className="mounted">Test</div>;

		mountJsx(".target", TestComponent);

		await expect.poll(() => findFirst(".base .mounted", fixture)).not.toBeNull();
		expect(fixture.childElementCount).toBe(1);
		expect(findFirst(".target", fixture)).toBeNull();
	});

	test("params from argument", async () =>
	{
		const fixture = getFixture(`<div></div>`);
		const TestComponent = vi.fn((props: Record<string, unknown>) => null);
		const args = {test: 1, a: true};

		mountJsx(fixture.firstElementChild as HTMLElement, TestComponent, {args});

		await vi.waitFor(() => expect(TestComponent).toHaveBeenCalled());
		expect(TestComponent.mock.calls[0]![0]).toEqual(args);
	});

	test("params from element", async () =>
	{
		const fixture = getFixture(`<div>{"test": 1,"a":true}</div>`);
		const TestComponent = vi.fn((props: Record<string, unknown>) => null);

		mountJsx(fixture.firstElementChild as HTMLElement, TestComponent);

		await vi.waitFor(() => expect(TestComponent).toHaveBeenCalled());
		expect(TestComponent.mock.calls[0]![0]).toEqual({test: 1, a: true});
	});

	test("merged params", async () =>
	{
		const fixture = getFixture(`<div>{"test":1,"a":true}</div>`);
		const TestComponent = vi.fn((props: Record<string, unknown>) => null);

		mountJsx(fixture.firstElementChild as HTMLElement, TestComponent, {
			args: {test: 3, b: "test"},
		});

		await vi.waitFor(() => expect(TestComponent).toHaveBeenCalled());
		expect(TestComponent.mock.calls[0]![0]).toEqual({
			// the one from the embedded JSON should win
			test: 1,
			b: "test",
			a: true,
		});
	});

	test("wrap element", () =>
	{
		const fixture = getFixture(`<div></div>`);
		const TestComponent = () => null;

		mountJsx(fixture.firstElementChild as HTMLElement, TestComponent, {
			wrap: "test-element-123",
		});

		expect(fixture.childElementCount).toBe(1);
		expect(fixture.firstElementChild!.classList.contains("test-element-123")).toBe(true);
	});

	test("context", async () =>
	{
		const fixture = getFixture(`
			<div class="target">
				<div class="mount-here"></div>
			</div>
			<div class="no-target">
				<div class="mount-here"></div>
			</div>
		`);
		const TestComponent = () => <div className="mounted">Test</div>;

		mountJsx(".mount-here", TestComponent, {
			context: findFirst(".target", fixture)!,
		});

		await expect.poll(() => findFirst(".target .mounted", fixture)).not.toBeNull();
		expect(findFirst(".no-target .mounted", fixture)).toBeNull();
		expect(findFirst(".no-target .mount-here", fixture)).not.toBeNull();
	});

	test("element without parent", () =>
	{
		const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
		const TestComponent = vi.fn((props: Record<string, unknown>) => null);

		mountJsx(document.createElement("div"), TestComponent);

		expect(consoleError).toHaveBeenCalledOnce();
		expect(TestComponent).not.toHaveBeenCalled();
	});
});
