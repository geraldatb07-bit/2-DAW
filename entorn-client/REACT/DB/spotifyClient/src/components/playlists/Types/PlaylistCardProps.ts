import type { GETPlaylistTrack } from "../../../APIManagement/PlaylistTracks/Interfaces/PlaylistTrack";
import type { GETPlaylistTracks } from "../../../APIManagement/PlaylistTracks/Interfaces/PlaylistTracks";
import type { GETTrack } from "../../../APIManagement/Tracks/Interfaces/Track";
import type { Playlist } from "../../../Model/Playlist";

export interface PlaylistCardProps {
    onSelectPlaylist: (playlistId: string, playlistTitle: string) => void;
    onDeletePlaylist: (playlistId: string) => void;
    onUpdatePlaylist: (playlistId: string, playlistTitle: string) => void;
    selectedPlaylistTitle: string;
    playlistTracks: GETPlaylistTracks[];
    onPlayTrack: (track: GETTrack) => void;
    delete: (playlistTrack: GETPlaylistTrack) => void;
    onCreatePlaylist?: () => void;
    edit?: (p:Playlist) => void;
}