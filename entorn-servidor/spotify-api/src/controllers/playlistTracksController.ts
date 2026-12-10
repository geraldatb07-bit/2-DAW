import { Request, Response } from "express";
import { createPlaylistTrack, deletePlaylistTrack, getTracksByPlaylistId } from "../Services/playlistTrackService";
import { PlaylistTrackBD } from "../interfaces/playlistTrack/playlistTracksBD";
import { createSuccessService } from "../interfaces/error/createSuccessService";
import { deleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { errorService } from "../interfaces/error/errorService";
import { selectSuccessService } from "../interfaces/error/selectSuccesService";

export async function getTracksByPlaylistIdController(req: Request, res: Response): Promise<Response> {
    const tracks = await getTracksByPlaylistId(req.params.id as string);
    return res.status(200).json(tracks);
}

export async function postPlaylistTrackController(req: Request, res: Response): Promise<Response> {
    const result: createSuccessService | errorService = await createPlaylistTrack(
        {
            playlistId: req.params.playlistId as string,
            trackId: req.params.trackId as string
        }
    );

    if (!result.success) {
        const errorResult = result as errorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }
    return res.status(result.code).json(result);
}

export async function deletePlaylistTrackController(req: Request, res: Response): Promise<Response> {
    const result: deleteSuccessService | errorService = await deletePlaylistTrack(
        {
            playlistId: req.params.playlistId as string,
            trackId: req.params.trackId as string
        }
    );

    if (!result.success) {
        const errorResult = result as errorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }
    return res.status(result.code).json(result);
}