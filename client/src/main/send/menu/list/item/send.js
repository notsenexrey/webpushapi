import axios from "axios"

export default function sendPush(id, data) {
	return axios.post('http://127.0.0.1:3090/push/' + id, data)
}