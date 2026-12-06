
import { db } from "#lib/server/db/index.ts";
import { test } from "#lib/server/db/schema.ts";
import { puzzleConditions } from "#lib/server/db/schema.ts";
import { eq } from "drizzle-orm";
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
    //await db.select().from(puzzleConditions).where(eq(puzzleConditions.puzzle_date, new Date(Number(params.date))))
    const puzzle = await db
	    .select()
	    .from(puzzleConditions)
	    .where(eq(puzzleConditions.puzzle_date, params.date))
        ;

	return {
		puzzle: puzzle,
        date: params.date
	};
};