export default function Status({ status }) {
	if (!status) return <strong style={{ color: 'grey' }}>Нет данных</strong>
	const { ok, code, msg, err } = status;
	const [pushStyle, pushText] = ok ? [{ color: 'green' }, 'активны'] : [{ color: 'red' }, 'неактивны'];
	return <div>
		Пуши: <strong style={pushStyle}>{pushText}</strong> <br />
		Код: <strong>{code ?? 'Нет кода'}</strong> <br />
		Сообщение: <strong>{msg ?? 'Нет сообщения'}</strong> <br />
		Ошибка: <strong>{err ?? 'Нет ошибки'}</strong>
	</div>
}