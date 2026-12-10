import type { GETPlaylistTrack } from "../../../APIManagement/PlaylistTracks/Interfaces/PlaylistTrack";
import type { Track } from "../../../Model/Track";

export interface SongRowProps {
    id:string;
    title: string;
    artist_name: string;
    artist_id?: string;
    duration: number;
    onPlay?: () => void;
    edit?: (t:Track) => void;
    delete?: (id:string) => void;
    add?: (playlistTrack: GETPlaylistTrack) => void;
}