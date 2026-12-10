import type { GETPlaylistTrack } from "../../../APIManagement/PlaylistTracks/Interfaces/PlaylistTrack";
import type { GETPlaylistTracks } from "../../../APIManagement/PlaylistTracks/Interfaces/PlaylistTracks";
import type { GETTrack } from "../../../APIManagement/Tracks/Interfaces/Track";

export interface PlaylistTracksCardProps {
    title: string;
    tracks?: GETTrack[];
    playlistTracks: GETPlaylistTracks[];
    onPlayTrack: (track: GETTrack) => void;
    delete: (playlistTrack: GETPlaylistTrack) => void;
    add: (playlistTrack: GETPlaylistTrack) => void;
}