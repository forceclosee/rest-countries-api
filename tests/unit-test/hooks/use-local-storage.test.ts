// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useLocalStorage } from "#/hooks/use-local-storage";

beforeEach(() => {
	window.localStorage.clear();
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	window.localStorage.clear();
});

describe("useLocalStorage", () => {
	it("returns the initial value when storage is empty", () => {
		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		expect(result.current[0]).toBe("dark");
	});

	it("reads and parses an existing value from storage", () => {
		window.localStorage.setItem("theme", JSON.stringify("light"));

		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		expect(result.current[0]).toBe("light");
	});

	it("writes updates as JSON and re-renders with the new value", () => {
		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		act(() => result.current[1]("light"));

		expect(result.current[0]).toBe("light");
		expect(window.localStorage.getItem("theme")).toBe('"light"');
	});

	it("supports functional updates", () => {
		const { result } = renderHook(() => useLocalStorage("count", 1));

		act(() => result.current[1]((current) => current + 1));
		expect(result.current[0]).toBe(2);
		expect(window.localStorage.getItem("count")).toBe("2");

		act(() => result.current[1]((current) => current + 1));
		expect(result.current[0]).toBe(3);
	});

	it("removes the stored item and falls back to the initial value", () => {
		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		act(() => result.current[1]("light"));
		act(() => result.current[2]());

		expect(result.current[0]).toBe("dark");
		expect(window.localStorage.getItem("theme")).toBeNull();
	});

	it("falls back to the initial value when stored JSON is invalid", () => {
		const consoleError = vi
			.spyOn(console, "error")
			.mockImplementation(() => {});
		window.localStorage.setItem("theme", "{not valid json");

		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		expect(result.current[0]).toBe("dark");
		expect(consoleError).toHaveBeenCalled();
	});

	it("keeps a stable snapshot reference between renders", () => {
		const { result, rerender } = renderHook(() =>
			useLocalStorage("settings", { page: 1 }),
		);
		const firstSnapshot = result.current[0];

		rerender();

		expect(result.current[0]).toBe(firstSnapshot);
	});

	it("reacts to storage events from other tabs", () => {
		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		act(() => {
			window.localStorage.setItem("theme", JSON.stringify("light"));
			window.dispatchEvent(new StorageEvent("storage", { key: "theme" }));
		});

		expect(result.current[0]).toBe("light");
	});

	it("ignores storage events for unrelated keys", () => {
		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		act(() => {
			window.localStorage.setItem("other-key", JSON.stringify("light"));
			window.dispatchEvent(new StorageEvent("storage", { key: "other-key" }));
		});

		expect(result.current[0]).toBe("dark");
	});

	it("reacts to a storage clear event where key is null", () => {
		const { result } = renderHook(() => useLocalStorage("theme", "dark"));

		act(() => result.current[1]("light"));
		act(() => {
			window.localStorage.clear();
			window.dispatchEvent(new StorageEvent("storage", { key: null }));
		});

		expect(result.current[0]).toBe("dark");
	});
});
