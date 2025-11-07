import Input from "./input";
import List from "./list";
import useInput from './use';

const init = {
	title: 'Новый заказ',
	body: `Лимон - 0.6 кг - 230 ₽
Огурцы - 0.7 кг - 199.99 ₽
Лук - 1.5 кг - 28.98 ₽
Картофель - 3 кг - 30 ₽`,
	actions: [],
	icon: 'https://market-api.flet.su/company/example/img/d5768650-bafe-4ea8-85a7-2da9931e72e6.ico',
	tag: 'test-notification-tag',
};

export default function Menu({ data }) {
	const state = useInput(init);
	const { setField, ...content } = state;
	return <div>
		<Input {...state} />
		<List data={data} content={content} />
	</div>
}