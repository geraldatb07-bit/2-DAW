import type { GETPlaylistTracks } from "../../../APIManagement/PlaylistTracks/Interfaces/PlaylistTracks";
import type { GETTrack } from "../../../APIManagement/Tracks/Interfaces/Track";

export interface PlaylistCardProps {
    onSelectPlaylist: (playlistId: string, playlistTitle: string) => void;
    selectedPlaylistTitle: string;
    playlistTracks: GETPlaylistTracks[];
    onPlayTrack: (track: GETTrack) => void;
    onCreatePlaylist?: () => void;
}