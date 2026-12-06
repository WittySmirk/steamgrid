
import { db } from "#lib/server/db/index.ts"
import { puzzleAnswers, games } from "#lib/server/db/schema.ts";
import { and, eq } from "drizzle-orm";
import type { RequestHandler } from './$types';


export const GET: RequestHandler = async ({ params }) => {
    console.log(params.x, params.y)
    const results = await db
        .select()
        .from(puzzleAnswers)
        .where(and(eq(puzzleAnswers.rowNum, Number(params.x)), eq(puzzleAnswers.colNum, Number(params.y)), eq(puzzleAnswers.appId, Number(params.appId))));

    const [name] = await db
        .select({name: games.name})
        .from(games)
        .where(eq(games.appId, Number(params.appId)));

    console.log(results)

    if (results.length > 0) {
        return Response.json({appId: params.appId, name: name.name, imageUrl: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${params.appId}/library_600x900.jpg` })
    }

    return Response.json(null)
};