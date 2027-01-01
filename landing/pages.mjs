import { statements } from "./rivals.mjs";

/** The pages in the order of the plan. The names are the files next to this one. */
const NAMES = ["self-hosted", "docker", "mcp", "estate-agents", "compare-six", "insulacrm", "atomic-crm", "espocrm", "chatbot", "blm", "openimmo", "kyero"];

export const landingPages = await Promise.all(
  NAMES.map(async (name) => {
    const { say, cite, list, done } = statements();
    const one = (await import(`./${name}.mjs`)).default({ say, cite, sources: list });
    done(one.path);
    return one;
  }),
);
