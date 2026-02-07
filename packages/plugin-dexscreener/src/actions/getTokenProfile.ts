import { Action, IAgentRuntime, Memory, State, HandlerCallback, elizaLogger, Content } from "@elizaos/core";

export interface TokenProfile {
    url: string;
    chainId: string;
    tokenAddress: string;
    icon?: string;
    header?: string;
    description?: string;
    links?: { type?: string; label?: string; url: string }[];
}

// Acción: Obtener Perfil del Token (Get Token Profile)
// Esta acción se dispara cuando el usuario pregunta por el precio o info de un token.

export const getTokenProfile: Action = {
    name: "GET_TOKEN_PROFILE",

    // Similes: Frases que activan esta acción
    similes: [
        "CHECK_TOKEN_PRICE",
        "CHECK_DEXSCREENER",
        "GET_TOKEN_INFO",
        "PRICE_CHECK"
    ],

    // Validación: Determina si esta acción es apropiada para el contexto actual
    validate: async (_runtime: IAgentRuntime, message: Memory) => {
        const text = message.content.text.toLowerCase();
        // Se activa si el mensaje menciona "price", "check", "token" o parece una dirección de Solana
        return text.includes("price") ||
            text.includes("check") ||
            text.includes("token") ||
            // Regex básica para detectar direcciones de Solana (base58)
            /[1-9A-HJ-NP-Za-km-z]{32,44}/.test(text);
    },

    description: "Get the price and info of a token from DexScreener",

    // Handler: La lógica principal que se ejecuta
    handler: async (
        _runtime: IAgentRuntime,
        _message: Memory,
        _state: State,
        _options: any,
        callback: HandlerCallback
    ) => {
        try {
            // Extraer la dirección del token del mensaje usando Expresiones Regulares
            const tokenAddressMatch = _message.content.text.match(/[1-9A-HJ-NP-Za-km-z]{32,44}/);

            if (!tokenAddressMatch) {
                // Si no encontramos una dirección, pedimos al usuario que especifique
                callback({
                    text: "I NEED A CONTRACT ADDRESS DEGEN! SEND ME THE CA! 🐸 (Provide the Solana token address)"
                });
                return true;
            }

            const tokenAddress = tokenAddressMatch[0];

            // Llamada a la API de DexScreener
            const response = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${tokenAddress}`);
            const data = await response.json();

            if (!data.pairs || data.pairs.length === 0) {
                callback({
                    text: "NO PAIRS FOUND! IS THIS A RUG? 📉 (Not financial advice. DYOR.)",
                });
                return true;
            }

            // Get the most liquid pair
            const pair = data.pairs[0];
            const priceUsd = pair.priceUsd;
            const priceChange = pair.priceChange.h24;
            const symbol = pair.baseToken.symbol;

            const commentary = priceChange > 0
                ? "PUMPING! 🚀"
                : "DUMPING! 📉";

            callback({
                text: `TICK TOCK! 💣\n\n$${symbol} IS TRADING AT $${priceUsd}\n24H CHANGE: ${priceChange}% - ${commentary}\n\nURL: ${pair.url}\n\n(Not financial advice. DYOR.)`,
            });
            return true;

        } catch (error) {
            elizaLogger.error("Error fetching DexScreener data", error);
            callback({
                text: "DEXSCREENER API IS CHOKING! CAN'T FETCH DATA! 💥",
            });
            return false;
        }
    },
    examples: [
        [
            {
                user: "{{user1}}",
                content: { text: "Check this token 2zMMhcVQhZJVq1oV6s..." },
            },
            {
                user: "Pepe Blast",
                content: {
                    text: "TICK TOCK! 💣\n\n$PEPE IS TRADING AT $0.000001\n24H CHANGE: 10% - PUMPING! 🚀\n\nURL: ...\n\n(Not financial advice. DYOR.)",
                    action: "GET_TOKEN_PROFILE",
                },
            },
        ],
    ],
};
