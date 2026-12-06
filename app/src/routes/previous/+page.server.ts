
import { db } from "#lib/server/db/index.ts";
import { test } from "#lib/server/db/schema.ts";
import { puzzleConditions } from "#lib/server/db/schema.ts";
import { lte } from "drizzle-orm";
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const today = new Date().toLocaleDateString('en-CA', {
		timeZone: 'America/Denver'
	});

    const puzzles = await db
	    .selectDistinct({date: puzzleConditions.puzzle_date})
	    .from(puzzleConditions)
        .where(lte(puzzleConditions.puzzle_date, today))
        ;

	return {
        puzzles: puzzles
	};
};