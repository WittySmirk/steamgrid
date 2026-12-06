
import { db } from "#lib/server/db/index.ts";
import { puzzleConditions } from "#lib/server/db/schema.ts";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
    //await db.select().from(puzzleConditions).where(eq(puzzleConditions.puzzle_date, new Date(Number(params.date))))
	const today = new Date().toLocaleDateString('en-CA', {
		timeZone: 'America/Denver'
	});

    if (params.date > today) {
        error(400, "Puzzle not released yet");
    }

    const puzzle = await db
	    .select()
	    .from(puzzleConditions)
	    .where(eq(puzzleConditions.puzzle_date, params.date))
        ;
    
    if(puzzle.length == 0) {
        error(400, "Puzzle does not exist")
    }

	return {
		puzzle: puzzle,
        date: params.date
	};
};