import {describe, expect, test} from "vitest";
import {parseElementContentAsJson} from "../../../src/json";
import {getFixture} from "../../fixture";

describe("json::parseElementContentAsJson()", () =>
{
	test.each<[string, unknown]>([
		[`<img>`, null],
		[`<div>"test"</div>`, "test"],
		[`<script type="application/json">{"a": "test"}</script>`, {a: "test"}],
		[`<script type="application/json">{"a": "test&amp;"}</script>`, {a: "test&"}],
		[`<script type="application/json">{"a": "test &lt;strong&gt;bold&lt;/strong&gt;"}</script>`, {a: "test <strong>bold</strong>"}],
	])("HTML: %s", (html, expected) =>
	{
		const fixture = getFixture(html);

		expect(parseElementContentAsJson(fixture.firstElementChild)).toEqual(expected);
	});

	test("element is null", () =>
	{
		expect(parseElementContentAsJson(null)).toBeNull();
	});
});
