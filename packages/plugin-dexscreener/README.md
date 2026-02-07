# @elizaos/plugin-dexscreener

Un plugin para ElizaOS que se integra con la API de DexScreener para obtener perfiles de tokens, datos de mercado y tendencias.

## Características

- **Obtener Perfil de Token (Get Token Profile)**: Obtiene precio, liquidez y datos de mercado para una dirección de token específica.
- **Obtener Tendencias (Get Latest Trends)**: Obtiene los tokens "boosted" y en tendencia más recientes.

## Configuración

Este plugin no requiere claves API específicas para los endpoints públicos.

## Uso

Añade el plugin a la configuración de tu personaje (character config):

```json
{
    "plugins": ["@elizaos/plugin-dexscreener"]
}
```

## Acciones

- `GET_TOKEN_PROFILE`: Se activa cuando se pregunta por detalles o precio de un token.
- `GET_LATEST_BOOSTED`: Se activa cuando se pregunta por tokens en tendencia o nuevos lanzamientos.
