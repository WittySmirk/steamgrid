import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	// 'en-CA' formats the date strictly as YYYY-MM-DD
	const todayMST = new Date().toLocaleDateString('en-CA', {
		timeZone: 'America/Denver'
	});

	console.log(todayMST)

	redirect(307, `/${todayMST}`);
};
