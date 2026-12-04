import type { PlaylistCreate } from "./Interfaces/PlaylistCreate";

export async function PutPlaylist(id: string, playlist: PlaylistCreate): Promise<void> {
    const response = await fetch(
        `http://localhost:3000/playlists/${id}`,
        {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(playlist)
        });
}