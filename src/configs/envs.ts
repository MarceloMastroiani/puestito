import "dotenv/config";
import { z } from "zod";

const envSchema = z
  .object({
    PORT: z.coerce.number<number>(),
  })
  .passthrough();

const result = envSchema.safeParse(process.env);

if (!result.success) {
  throw new Error('Config validation error: ' + result.error.message);
}

const envsVars = result.data;

export const envs = {
  port: envsVars.PORT,
};
