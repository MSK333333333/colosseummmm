import { Action, IAgentRuntime, Memory, State, HandlerCallback, elizaLogger } from "@elizaos/core";

export const getLatestBoosted: Action = {
    name: "GET_LATEST_BOOSTED",
    similes: ["CHECK_TRENDS", "TRENDING_TOKENS", "FIND_GEMS", "SCAN_MARKET"],
    description: "Get latest boosted/trending tokens from DexScreener",
    validate: async (runtime: IAgentRuntime, message: Memory) => {
        return true;
    },
    handler: async (
        runtime: IAgentRuntime,
        message: Memory,
        state: State,
        options: any,
        callback: HandlerCallback
    ) => {
        elizaLogger.log("DexScreener trending action triggered");

        try {
            // DexScreener API for boosted tokens (or similar endpoint)
            // Note: DexScreener public API documentation might vary, using a common endpoint key for latest tokens
            const response = await fetch("https://api.dexscreener.com/token-profiles/latest/v1");
            const data = await response.json();

            if (!data || data.length === 0) {
                callback({
                    text: "MARKET IS DEAD! NO MOVEMENT! 💀 (Not financial advice. DYOR.)",
                });
                return true;
            }

            // Get top 3
            const top = data.slice(0, 3).map((t: any) => `$${t.tokenAddress} (${t.chainId})`).join("\n");

            callback({
                text: `TICK TOCK! 💣 FRESH TOKENS JUST DROPPED!\n\n${top}\n\nI SMELL VOLATILITY! 👃🐸\n\n(Not financial advice. DYOR.)`,
            });
            return true;

        } catch (error) {
            elizaLogger.error("Error fetching DexScreener trends", error);
            callback({
                text: "MY BOMB IS INTERFERING WITH THE SIGNAL! CAN'T CHECK TRENDS! 💥",
            });
            return false;
        }
    },
    examples: [
        [
            {
                user: "{{user1}}",
                content: { text: "What's trending right now?" },
            },
            {
                user: "Pepe Blast",
                content: {
                    text: "TICK TOCK! 💣 FRESH TOKENS JUST DROPPED!\n\n$PEPE (SOL)\n$WOJAK (ETH)\n$CHAD (BASE)\n\nI SMELL VOLATILITY! 👃🐸\n\n(Not financial advice. DYOR.)",
                    action: "GET_LATEST_BOOSTED",
                },
            },
        ],
    ],
};
