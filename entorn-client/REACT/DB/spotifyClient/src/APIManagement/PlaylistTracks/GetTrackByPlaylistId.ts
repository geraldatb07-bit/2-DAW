import { ENV } from "../../Config/env";

export async function getTracksByPlaylistId(playlistId: string): Promise<void> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playliststracks/${playlistId}`);
}
