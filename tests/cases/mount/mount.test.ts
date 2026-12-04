import {describe, expect, test, vi} from "vitest";
import {mount} from "../../../src/react/mount";
import {getFixture} from "../../fixture";

const exampleHtml = `
	<div id="element-1">
		<div id="element-1-1" class="a"></div>
		<div id="element-1-2"></div>
	</div>
	<div id="element-2">
		<div id="element-2-1" class="a"></div>
		<div id="element-2-2" class="a"></div>
	</div>
	<div id="element-3" class="a"></div>
`;

const mountedIds = (mountable: ReturnType<typeof vi.fn>) =>
	mountable.mock.calls.map(([element]) => (element as HTMLElement).id);

describe("mount::mount()", () =>
{
	test("basic test", () =>
	{
		getFixture(exampleHtml);
		const mountable = vi.fn();

		mount(".a", mountable);

		expect(mountedIds(mountable)).toEqual([
			"element-1-1",
			"element-2-1",
			"element-2-2",
			"element-3",
		]);
	});

	test("with context", () =>
	{
		getFixture(exampleHtml);
		const mountable = vi.fn();

		mount(".a", mountable, {context: document.getElementById("element-1")!});

		expect(mountedIds(mountable)).toEqual(["element-1-1"]);
	});

	test("with element and element list", () =>
	{
		getFixture(exampleHtml);
		const mountable = vi.fn();
		const element1 = document.getElementById("element-1")!;
		const element3 = document.getElementById("element-3")!;

		mount(element1, mountable);
		mount([element3, element1], mountable);

		expect(mountedIds(mountable)).toEqual(["element-1", "element-3", "element-1"]);
	});

	test("with args", () =>
	{
		getFixture(exampleHtml);
		const mountable = vi.fn();

		mount("#element-2", mountable, {args: [123, "test"]});

		expect(mountable).toHaveBeenCalledExactlyOnceWith(document.getElementById("element-2"), 123, "test");
	});
});
