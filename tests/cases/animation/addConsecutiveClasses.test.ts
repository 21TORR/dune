import {describe, expect, test, vi} from "vitest";
import {addConsecutiveClasses} from "../../../src/animation";

const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));

describe("animation::addConsecutiveClasses()", () =>
{
	test("basic test", async () =>
	{
		const element = document.createElement("div");

		addConsecutiveClasses(element, "class-1", "class-2");

		await nextFrame();
		expect(element.classList.contains("class-1")).toBe(true);

		await nextFrame();
		expect(element.classList.contains("class-2")).toBe(true);
	});

	test("fast removal", async () =>
	{
		const element = document.createElement("div");

		addConsecutiveClasses(element, "class-1", "class-2");

		await nextFrame();
		expect(element.classList.contains("class-1")).toBe(true);
		element.classList.remove("class-1");

		await nextFrame();
		expect(element.classList.contains("class-2")).toBe(false);
	});

	test("with callback", async () =>
	{
		const element = document.createElement("div");
		const onUpdate = vi.fn();

		addConsecutiveClasses(element, "class-1", "class-2", onUpdate);

		await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledTimes(2));
		expect(onUpdate.mock.calls).toEqual([[false], [true]]);
	});
});
