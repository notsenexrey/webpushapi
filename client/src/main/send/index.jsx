import Menu from './menu';
import useSend from './use';

export default function Send() {
	const { data, get, drop } = useSend();
	const { endpoints, err, wait } = data;
	return <fieldset style={{ display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
		{wait && <strong>Выполняется запрос...</strong>}
		{endpoints ? <Menu data={endpoints} /> : <strong>Данных нет</strong>}
		{err && <strong>Ошибка: {err}</strong>}
		<br />
		<div>
			<button disabled={wait} onClick={get}>{endpoints ? 'Обновить' : 'Получить данные'}</button>
			<button disabled={wait || !endpoints?.length} onClick={drop}>Сброс записей</button>
		</div>
	</fieldset>
}