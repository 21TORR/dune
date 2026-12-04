import {afterEach, beforeEach} from "vitest";

let fixture: HTMLElement|null = null;

beforeEach(() =>
{
	fixture = document.createElement("div");
	fixture.id = "test-fixture";
	document.body.appendChild(fixture);
});

afterEach(() =>
{
	fixture?.remove();
	fixture = null;
});

/**
 * Returns the fixture element, which is recreated for every test.
 */
export function getFixture (html?: string) : HTMLElement
{
	if (!fixture)
	{
		throw new Error("Fixture is only available inside of tests.");
	}

	if (undefined !== html)
	{
		fixture.innerHTML = html;
	}

	return fixture;
}
