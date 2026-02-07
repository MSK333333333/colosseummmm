import { Plugin } from "@elizaos/core";
import { getTokenProfile } from "./actions/getTokenProfile";
import { getLatestBoosted } from "./actions/getLatestBoosted";

// Definición del Plugin DexScreener
// Exportamos el objeto del plugin que ElizaOS cargará
export const dexscreenerPlugin: Plugin = {
    name: "dexscreener", // Nombre interno del plugin
    description: "Integración con DexScreener para obtener datos de tokens y tendencias de mercado", // Descripción
    actions: [
        // Lista de acciones que este plugin habilita
        getTokenProfile, // Acción para ver perfil de un token
        getLatestBoosted // Acción para ver tendencias
    ],
    evaluators: [], // Evaluadores (no usados por ahora)
    providers: [], // Proveedores de contexto (no usados por ahora)
};

export default dexscreenerPlugin;
