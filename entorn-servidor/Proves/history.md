**Descripció:**

Provar el registre i la consulta de l'historial amb la API.

**Prova:**

Enviar un `POST` a `/tracks/user/history` amb un `user_id` i un `track_id` existents. Després, consultar `GET /history`.

**Resultat esperat:**

- El `POST` retorna el codi 201.
- El `GET` retorna les reproduccions amb cançó, artista, durada, correu de l'usuari i data.
- Les reproduccions més recents apareixen primer.

**Comprovat:** el correu retornat correspon al `user_id` de la reproducció.

