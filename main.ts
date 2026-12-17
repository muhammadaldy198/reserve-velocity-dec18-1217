// Entrypoint: selective reserve-velocity rider, shipped defaults
// velocity 3, lookback 150, take-profit 1.7, stop 0.4, brake 28%.
import { runBot } from './vendor/agentfun-bot.ts';
import { makeBot } from './strategy.ts';

await runBot(makeBot());
