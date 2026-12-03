import { ENV } from "../../Config/env";

export async function carregarDadesPlaylist(playlistId: string): Promise<Response> {
    const resposta: Response = await fetch(
        `${ENV.API_BASE_URL}/playliststracks/${playlistId}`);
    return resposta;
}
