import axios from "axios";
import { useState } from "react";

export default function useSend() {
	const [data, setData] = useState({
		wait: false,
		endpoints: null,
		err: null,
	});
	const change = o => setData(r => ({ ...r, ...o }));
	function fn(url, cb) {
		return async () => {
			change({ wait: true, err: null });
			try {
				const r = await axios.get(url);
				const o = cb(r);
				change({ wait: false, err: null, ...o });
			} catch (err) {
				change({ wait: false, endpoints: null, err: err.toString() });
			}
		}
	}
	const get = fn('http://127.0.0.1:3090/list', r => ({ endpoints: r.data }));
	const drop = fn('http://127.0.0.1:3090/drop', r => ({ endpoints: null }));
	return { data, get, drop }
}