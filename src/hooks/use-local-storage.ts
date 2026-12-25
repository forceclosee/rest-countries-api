import {
	useCallback,
	useRef,
	useSyncExternalStore,
	type Dispatch,
	type SetStateAction,
} from "react";

const IS_SERVER = typeof window === "undefined";

// same-tab notification; the native "storage" event only fires in other tabs
const SYNC_EVENT = "local-storage";

export function useLocalStorage<T>(
	key: string,
	initialValue: T,
): [T, Dispatch<SetStateAction<T>>, () => void] {
	// Pin the initial value so callers passing fresh objects/arrays don't
	// invalidate every callback on each render.
	const initialValueRef = useRef(initialValue);

	// useSyncExternalStore requires getSnapshot to return the same reference
	// until storage actually changes, so cache the parsed value by raw string.
	const snapshotCacheRef = useRef<{
		key: string;
		raw: string | null;
		value: T;
	} | null>(null);

	// read from localStorage (client only - React calls this after hydration)
	const getSnapshot = useCallback((): T => {
		const raw = window.localStorage.getItem(key);
		const cached = snapshotCacheRef.current;

		if (cached && cached.key === key && cached.raw === raw) {
			return cached.value;
		}

		let value: T;

		try {
			value = raw === null ? initialValueRef.current : JSON.parse(raw);
		} catch (error) {
			console.error(`Error parsing localStorage key "${key}":`, error);
			value = initialValueRef.current;
		}

		snapshotCacheRef.current = { key, raw, value };
		return value;
	}, [key]);

	// used for SSR and during hydration so the markup matches the server
	const getServerSnapshot = useCallback((): T => initialValueRef.current, []);

	const subscribe = useCallback(
		(onStoreChange: () => void) => {
			const handleStorageChange = (event: Event) => {
				if (!(event instanceof StorageEvent)) return;
				// key === null is emitted by localStorage.clear() in other tabs
				if (event.key !== null && event.key !== key) return;
				onStoreChange();
			};

			// native event: changes made in other tabs
			window.addEventListener("storage", handleStorageChange);
			// custom event: changes made in this tab (see setValue / removeValue)
			window.addEventListener(SYNC_EVENT, handleStorageChange);

			return () => {
				window.removeEventListener("storage", handleStorageChange);
				window.removeEventListener(SYNC_EVENT, handleStorageChange);
			};
		},
		[key],
	);

	const storedValue = useSyncExternalStore(
		subscribe,
		getSnapshot,
		getServerSnapshot,
	);

	// set localStorage item
	const setValue: Dispatch<SetStateAction<T>> = useCallback(
		(value) => {
			if (IS_SERVER) {
				console.warn(`Tried setting localStorage key "${key}" in server`);
				return;
			}

			try {
				// allow value to be a function so we have the same API as useState
				const newValue =
					value instanceof Function ? value(getSnapshot()) : value;

				window.localStorage.setItem(key, JSON.stringify(newValue));

				// notify same-tab subscribers (native storage event only reaches other tabs)
				window.dispatchEvent(new StorageEvent(SYNC_EVENT, { key }));
			} catch (error) {
				console.warn(`Error setting localStorage key "${key}":`, error);
			}
		},
		[key, getSnapshot],
	);

	// delete item from localStorage
	const removeValue = useCallback(() => {
		if (IS_SERVER) {
			console.warn(`Tried removing localStorage key "${key}" in server`);
			return;
		}

		try {
			window.localStorage.removeItem(key);

			// notify same-tab subscribers
			window.dispatchEvent(new StorageEvent(SYNC_EVENT, { key }));
		} catch (error) {
			console.warn(`Error removing localStorage key "${key}":`, error);
		}
	}, [key]);

	return [storedValue, setValue, removeValue];
}
