import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0:2',
  releaseNotes: {
    en_US:
      "The Web UI is now locked before you set a password: until you run Set Web UI Password, the StartOS proxy refuses every request instead of letting anyone in. Nothing changes once a password is set. God's Eye View itself is unchanged.",
    es_ES:
      "La interfaz web ahora está bloqueada antes de que establezcas una contraseña: hasta que ejecutes Establecer contraseña de la interfaz web, el proxy de StartOS rechaza todas las solicitudes en lugar de dejar pasar a cualquiera. Nada cambia una vez establecida la contraseña. God's Eye View en sí no cambia.",
    de_DE:
      "Die Weboberfläche ist jetzt gesperrt, bevor ein Passwort gesetzt ist: Bis du Passwort der Weboberfläche festlegen ausführst, weist der StartOS-Proxy jede Anfrage ab, statt jeden hereinzulassen. Sobald ein Passwort gesetzt ist, ändert sich nichts. God's Eye View selbst ist unverändert.",
    pl_PL:
      "Interfejs WWW jest teraz zablokowany, zanim ustawisz hasło: dopóki nie uruchomisz akcji Ustaw hasło interfejsu webowego, proxy StartOS odrzuca każde żądanie zamiast wpuszczać każdego. Po ustawieniu hasła nic się nie zmienia. Sam God's Eye View się nie zmienia.",
    fr_FR:
      "L'interface web est désormais verrouillée avant que vous définissiez un mot de passe : tant que vous n'avez pas lancé Définir le mot de passe de l'interface web, le proxy StartOS refuse toutes les requêtes au lieu de laisser entrer n'importe qui. Rien ne change une fois le mot de passe défini. God's Eye View lui-même ne change pas.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
