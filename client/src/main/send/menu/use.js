import { useMemo, useState } from "react";

export default function useInput(init) {
	const [input, setInput] = useState(init);
	const setField = useMemo(() => (k, v) => setInput(o => {
		o = { ...o };
		o[k] = typeof v === 'function' ? v(o[k]) : v;
		return o;
	}));
	return { ...input, setField }
}