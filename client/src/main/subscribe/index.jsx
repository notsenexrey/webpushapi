import Status from "./status";
import useSubscribe from "./use";

export default function Subscribe() {
	const { status, run, reset } = useSubscribe();
	return <fieldset >
		<label>Статус подписки на пуши</label><br />
		<Status status={status} /><br />
		<button disabled={status?.ok || status?.wait} onClick={run}>Подписаться на пуши</button>
		<button disabled={!status?.ok || status?.wait} onClick={reset}>Сброс</button>
	</fieldset>
}