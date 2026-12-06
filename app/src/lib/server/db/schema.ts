import { pgTable, serial, integer, text, bigint, numeric, boolean, date, smallint } from 'drizzle-orm/pg-core';

export const test = pgTable('test', {
	hello: text()
});

export const games = pgTable('games', {
	appId: bigint("app_id", {"mode": "number"}).notNull().primaryKey(),
	name: text().notNull(),
	price: numeric().notNull(),
	windows: boolean().notNull(),
	mac: boolean().notNull(),
	linux: boolean().notNull(),
})

export const puzzleAnswers = pgTable('puzzle_answers', {
	puzzleDate: date("puzzle_date").notNull().primaryKey(),
	rowNum: smallint("row_num").notNull(),
	colNum: smallint("col_num").notNull(),
	appId: bigint("app_id", {"mode": "number"}).notNull().references(() => games.appId)
})

export const puzzleConditions = pgTable("puzzle_conditions", {
	puzzle_date: date("puzzle_date").notNull().primaryKey(),
	axis: text().notNull(),
	position: smallint().notNull(),
	clue: text()
})