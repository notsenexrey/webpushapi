import { useState } from "react";
import sendPush from "./send";

export default function Item({ _id, content }) {
	const [wait, setWait] = useState(false);
	const onClick = ev => {
		setWait(true);
		sendPush(_id, content)
			.then(r => {
				console.log(_id, r);
				setWait(false);
			})
			.catch(err => {
				console.error(err);
				setWait(false);
			});
	}
	return <li>
		<button disabled={wait} onClick={onClick}>Отправить пуш</button>
	</li>
}