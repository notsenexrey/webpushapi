import Send from "./send";
import Subscribe from "./subscribe";

const send = {
	id: 'send',
	name: 'Рассылка пушей',
	Component: Send,
};

const subscribe = {
	id: 'subscribe',
	name: 'Подписаться на пуши',
	Component: Subscribe,
};

const type = { send, subscribe };
const list = Object.values(type);
const def = { type, list };

export default def;