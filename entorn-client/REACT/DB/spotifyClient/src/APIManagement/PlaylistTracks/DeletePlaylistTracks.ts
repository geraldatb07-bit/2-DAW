import { ENV } from "../../Config/env";
import type { GETPlaylistTrack } from "./Interfaces/PlaylistTrack";

export async function deletePlaylistTrack(id: GETPlaylistTrack): Promise<void> {
    const eliminar: Response = await fetch(
        `${ENV.API_BASE_URL}/playliststracks/${id.playlist_id}/${id.track_id}`,
        {
            method: 'DELETE',
            headers: { "Content-Type": "application/json" }
        }
    )
}