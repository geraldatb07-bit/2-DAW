```bash
curl --location 'http://localhost:3000/playliststracks/D7BB3102-6FD2-4E99-84A0-BF05102C2D8A'
--request GET
{
    "success": true,
    "code": 200,
    "data": [
        {
            "id": "D01F36E9-3232-45F4-A497-0BE121CEEE7F",
            "title": "Rattle and hum",
            "artist": "Dire Straits",
            "duration": 200
        },
        {
            "id": "9162CEAB-F4E8-4BEF-A132-18F60F632BA5",
            "title": "Sunday bloody sunday",
            "artist": "U2",
            "duration": 212
        },
        {
            "id": "ACD04F00-5CF5-4BFB-BC2E-2124D59DB71C",
            "title": "Cone",
            "artist": "Gerald",
            "duration": 230
        },
        {
            "id": "C58255B5-5FDE-4583-8CB1-80D5EC364AFB",
            "title": "holaadeu",
            "artist": "U2",
            "duration": 190
        },
        {
            "id": "5799A23C-58CB-413F-BECA-85BCF53E084D",
            "title": "Rattle and hum",
            "artist": "U2",
            "duration": 320
        },
        {
            "id": "BF9E5FD4-3B2B-4994-A4E8-BAD231A9B617",
            "title": "holaadeu",
            "artist": "U2",
            "duration": 190
        },
        {
            "id": "F09A7DBC-00C0-48FE-AE2D-C09E06FF9DEC",
            "title": "yooooo",
            "artist": "U2",
            "duration": 199
        }
    ]
}
```
**Sentencia SQL**
```
    CREATE VIEW dbo.VW_TracksPlaylist AS
    SELECT
        pt.playlist_id,
        t.id AS id,
        t.title,
        a.name AS artist,
        t.artist_id,
        t.duration
    FROM Track AS t
    INNER JOIN PlaylistTracks AS pt ON pt.track_id = t.id
    INNER JOIN Playlist AS p ON p.id = pt.playlist_id
    INNER JOIN Artist AS a ON a.id = t.artist_id;
```

**Resultat esperat:**

Codi HTTP: 200 OK.

Ens retorna correctament les propietats dels tracks de la playlist que li solicitem.

-----------------------------------------------------------------------------------

```bash
curl --location 'http://localhost:3000/playliststracks/D7BB3102-6FD2-4E99-84A0-BF05102C2D8A/F09A7DBC-00C0-48FE-AE2D-C09E06FF9DEC'
--request DELETE

```
**Resultat esperat:**

Codi HTTP: 200 OK.

Elimina correctament els tracks de la playlist que li solicitem sense eliminar-la del catàleg general de cançons.