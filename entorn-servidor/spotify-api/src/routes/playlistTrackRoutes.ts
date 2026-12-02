import { Router } from "express";
import { getAllPlaylistTracksController, postPlaylistTrackController, deletePlaylistTrackController, getTracksByPlaylistIdController } from "../controllers/playlistTracksController";

export const playlistTrackRouter: Router = Router();

playlistTrackRouter.get("/", getAllPlaylistTracksController);
playlistTrackRouter.get("/:id", getTracksByPlaylistIdController)
playlistTrackRouter.post("/", postPlaylistTrackController);
playlistTrackRouter.delete("/:id", deletePlaylistTrackController);