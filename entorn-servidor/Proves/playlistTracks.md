```bash
curl --location 'http://localhost:3000/playliststracks/D7BB3102-6FD2-4E99-84A0-BF05102C2D8A'
--request GET
{
    "success": true,
    "code": 200,
    "data": [
        {
            "id": "4B8153AF-2C76-4F3A-9891-4FE72EDC812D",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "D01F36E9-3232-45F4-A497-0BE121CEEE7F"
        },
        {
            "id": "56265351-BE02-4A7D-AC24-B5B43BBA3762",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "9162CEAB-F4E8-4BEF-A132-18F60F632BA5"
        },
        {
            "id": "60AC2030-A887-4024-A67D-253D3B78EFAD",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "ACD04F00-5CF5-4BFB-BC2E-2124D59DB71C"
        },
        {
            "id": "FFD00AF9-74E4-4B60-8C4B-4234DBB75861",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "C58255B5-5FDE-4583-8CB1-80D5EC364AFB"
        },
        {
            "id": "9FC91E9C-A0EA-48D2-AE52-3DF1C90AAD85",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "5799A23C-58CB-413F-BECA-85BCF53E084D"
        },
        {
            "id": "58CE4925-3D95-407D-8A01-7FB9B23D068D",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "BF9E5FD4-3B2B-4994-A4E8-BAD231A9B617"
        },
        {
            "id": "426AACB9-EE28-4A71-A5F3-B863A86E066A",
            "playlist_id": "D7BB3102-6FD2-4E99-84A0-BF05102C2D8A",
            "track_id": "F09A7DBC-00C0-48FE-AE2D-C09E06FF9DEC"
        }
    ]
}
```

**Resultat esperat:**

Codi HTTP: 200 OK.

Ens retorna correctament els tracks de la playlist que li demanem.