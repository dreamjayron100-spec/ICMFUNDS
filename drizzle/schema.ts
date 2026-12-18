import {
  bigint,
  boolean,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

/** Starter table retained so the checked-in base migration stays compatible. */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  teamRole: varchar("teamRole", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/** Better Auth's user table with the username plugin fields and a server-owned role. */
export const authUsers = mysqlTable("auth_user", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  emailVerified: boolean("emailVerified").default(false).notNull(),
  image: text("image"),
  username: varchar("username", { length: 100 }).notNull().unique(),
  displayUsername: varchar("displayUsername", { length: 100 }),
  role: varchar("role", { length: 32 }).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const authSessions = mysqlTable("auth_session", {
  id: varchar("id", { length: 36 }).primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: varchar("token", { length: 255 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  ipAddress: varchar("ipAddress", { length: 100 }),
  userAgent: text("userAgent"),
  userId: varchar("userId", { length: 36 }).notNull().references(() => authUsers.id, { onDelete: "cascade" }),
}, table => [index("auth_session_user_idx").on(table.userId)]);

export const authAccounts = mysqlTable("auth_account", {
  id: varchar("id", { length: 36 }).primaryKey(),
  accountId: varchar("accountId", { length: 255 }).notNull(),
  providerId: varchar("providerId", { length: 100 }).notNull(),
  userId: varchar("userId", { length: 36 }).notNull().references(() => authUsers.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => [index("auth_account_user_idx").on(table.userId)]);

export const authVerifications = mysqlTable("auth_verification", {
  id: varchar("id", { length: 36 }).primaryKey(),
  identifier: varchar("identifier", { length: 255 }).notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => [index("auth_verification_identifier_idx").on(table.identifier)]);

export const funds = mysqlTable("funds", {
  id: varchar("id", { length: 36 }).primaryKey(),
  ownerUserId: varchar("ownerUserId", { length: 36 }).notNull(),
  name: varchar("name", { length: 80 }).notNull(),
  /** Cached balance updated in the same database transaction as each ledger entry. */
  balanceMinor: bigint("balanceMinor", { mode: "number" }).default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [index("funds_owner_created_idx").on(table.ownerUserId, table.createdAt)]);

export const transactions = mysqlTable("transactions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  fundId: varchar("fundId", { length: 36 }).notNull().references(() => funds.id, { onDelete: "cascade" }),
  ownerUserId: varchar("ownerUserId", { length: 36 }).notNull(),
  type: mysqlEnum("type", ["deposit", "withdrawal"]).notNull(),
  amountMinor: bigint("amountMinor", { mode: "number" }).notNull(),
  reason: text("reason"),
  note: varchar("note", { length: 250 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [
  index("transactions_owner_created_idx").on(table.ownerUserId, table.createdAt),
  index("transactions_fund_created_idx").on(table.fundId, table.createdAt),
]);
