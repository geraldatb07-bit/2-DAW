import { ENV } from "../../Config/env";
import type { GETPlaylistTrack } from "./Interfaces/PlaylistTrack";

export async function PostPlaylistTrack(id: GETPlaylistTrack){
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playliststracks/${id.playlist_id}/${id.track_id}`,
        {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(id)
        })
} 