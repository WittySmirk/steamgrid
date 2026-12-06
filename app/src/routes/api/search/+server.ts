import { db } from "#lib/server/db/index.ts"
import { games } from "#lib/server/db/schema.ts";
import { ilike } from "drizzle-orm";
import { sql } from "drizzle-orm";
import type { RequestHandler } from './$types';


export const GET: RequestHandler = async ({ url }) => {
    try {
        const query = url.searchParams.get("q")?.trim();

        if (!query || query.length < 3) {
            return Response.json([]);
        }

        const results = await db
            .select({
                appId: games.appId,
                name: games.name
            })
            .from(games)
            .where(ilike(games.name, `%${query}%`))
            .orderBy(games.name)
            .limit(10);

        console.log(results);

        return Response.json(results);
    } catch (error) {
        console.error("Search failed:", error);
        return Response.json({ error: "Search failed" }, { status: 500 });
    }
};