import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.0:0',
  releaseNotes: {
    en_US:
      "God's Eye View updates to 0.4.0. The Omnibar takes places, coordinates, layers and plain-language commands, and a typed Ask GEV chat (through OpenAI or Gemini) runs the same map actions as voice. Picking anything opens one Context card, and the Cockpit can ride satellites. Typed chat spends your own API credit; it has its own limit, separate from voice, which defaults to the OpenAI or Gemini value in Voice & Spend Controls. Release notes: https://github.com/bilawalsidhu/gods-eye-view/releases/tag/v0.4.0",
    es_ES:
      "God's Eye View se actualiza a 0.4.0. La Omnibar acepta lugares, coordenadas, capas y comandos en lenguaje natural, y un chat escrito Ask GEV (con OpenAI o Gemini) ejecuta las mismas acciones del mapa que la voz. Al elegir cualquier elemento se abre una sola tarjeta de Contexto, y el Cockpit puede seguir satélites. El chat escrito gasta tu propio crédito de API; tiene su propio límite, aparte del de la voz, que por defecto sigue el valor de OpenAI o Gemini en Voz y control de gasto. Notas de la versión: https://github.com/bilawalsidhu/gods-eye-view/releases/tag/v0.4.0",
    de_DE:
      "God's Eye View wird auf 0.4.0 aktualisiert. Die Omnibar versteht Orte, Koordinaten, Ebenen und Befehle in normaler Sprache, und ein getippter Ask-GEV-Chat (über OpenAI oder Gemini) führt dieselben Kartenaktionen aus wie die Stimme. Wer etwas auswählt, bekommt eine einzige Kontextkarte, und das Cockpit kann Satelliten begleiten. Der getippte Chat verbraucht dein eigenes API-Guthaben; er hat ein eigenes Limit, getrennt von der Stimme, das standardmäßig dem OpenAI- oder Gemini-Wert unter Sprache & Kostenkontrolle entspricht. Versionshinweise: https://github.com/bilawalsidhu/gods-eye-view/releases/tag/v0.4.0",
    pl_PL:
      "God's Eye View aktualizuje się do wersji 0.4.0. Omnibar przyjmuje miejsca, współrzędne, warstwy i polecenia w zwykłym języku, a pisany czat Ask GEV (przez OpenAI lub Gemini) wykonuje te same akcje na mapie co głos. Wybranie czegokolwiek otwiera jedną kartę Kontekstu, a Cockpit potrafi śledzić satelity. Pisany czat wydaje Twój własny kredyt API; ma własny limit, osobny od głosu, który domyślnie odpowiada wartości OpenAI lub Gemini z akcji Głos i kontrola wydatków. Informacje o wydaniu: https://github.com/bilawalsidhu/gods-eye-view/releases/tag/v0.4.0",
    fr_FR:
      "God's Eye View passe en 0.4.0. L'Omnibar accepte des lieux, des coordonnées, des couches et des commandes en langage courant, et un chat écrit Ask GEV (via OpenAI ou Gemini) lance les mêmes actions sur la carte que la voix. Choisir un élément ouvre une seule fiche Contexte, et le Cockpit peut suivre des satellites. Le chat écrit dépense votre propre crédit d'API ; il a sa propre limite, distincte de la voix, qui suit par défaut la valeur OpenAI ou Gemini de Voix et contrôle des dépenses. Notes de version : https://github.com/bilawalsidhu/gods-eye-view/releases/tag/v0.4.0",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
