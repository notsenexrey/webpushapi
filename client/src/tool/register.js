import axios from 'axios';

export default async function register(result) {
	return await axios.post('http://127.0.0.1:3090/register', result)
}