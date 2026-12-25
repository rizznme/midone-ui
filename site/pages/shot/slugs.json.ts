// The shot pages' names, for ops/scripts/mockup-shots.mjs: every template cover and every stage.
import { SHOT_SLUGS } from "../../mockups/shots";

export const GET = () => new Response(JSON.stringify(SHOT_SLUGS), { headers: { "Content-Type": "application/json" } });
