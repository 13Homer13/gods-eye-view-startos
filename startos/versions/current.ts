import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0:2',
  releaseNotes: {
    en_US:
      "The Web UI password gate is now always on at the StartOS proxy: until you run Set Web UI Password it admits nobody, and nothing changes once a password is set. God's Eye View itself is unchanged.",
    es_ES:
      "La puerta de contraseña de la interfaz web ahora está siempre activa en el proxy de StartOS: hasta que ejecutes Establecer contraseña de la interfaz web no admite a nadie, y nada cambia una vez establecida la contraseña. God's Eye View en sí no cambia.",
    de_DE:
      "Die Passwortschranke der Weboberfläche ist jetzt immer am StartOS-Proxy aktiv: Bis du Passwort der Weboberfläche festlegen ausführst, lässt sie niemanden durch, und nach dem Setzen eines Passworts ändert sich nichts. God's Eye View selbst ist unverändert.",
    pl_PL:
      "Bramka z hasłem interfejsu WWW jest teraz zawsze włączona na proxy StartOS: dopóki nie uruchomisz akcji Ustaw hasło interfejsu webowego, nikogo nie wpuszcza, a po ustawieniu hasła nic się nie zmienia. Sam God's Eye View się nie zmienia.",
    fr_FR:
      "La barrière par mot de passe de l'interface web est désormais toujours active sur le proxy StartOS : tant que vous n'avez pas lancé Définir le mot de passe de l'interface web, elle n'admet personne, et rien ne change une fois le mot de passe défini. God's Eye View lui-même ne change pas.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
