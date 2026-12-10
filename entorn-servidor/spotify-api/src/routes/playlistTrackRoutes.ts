import { Router } from "express";
import { postPlaylistTrackController, deletePlaylistTrackController, getTracksByPlaylistIdController } from "../controllers/playlistTracksController";

export const playlistTrackRouter: Router = Router();

playlistTrackRouter.get("/:id", getTracksByPlaylistIdController);
playlistTrackRouter.post("/:playlistId/:trackId", postPlaylistTrackController);
playlistTrackRouter.delete("/:playlistId/:trackId", deletePlaylistTrackController);