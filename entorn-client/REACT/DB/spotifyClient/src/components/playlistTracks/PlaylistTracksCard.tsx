import ListSongs from "../songs/ListSongs";
import type { PlaylistTracksCardProps } from "./Types/PlaylistTracksCardProps";

const PlaylistTracksCard = (props: PlaylistTracksCardProps) => {
    function handleRemoveTrackFromPlaylist(trackId: string) {
        const playlistId = props.playlistTracks[0].playlist_id;
        props.delete({ playlist_id: playlistId, track_id: trackId });
    }
    return (
        <section className="playlist-tracks-component">
            <h2>{props.title}</h2>
            {
                props.playlistTracks.length === 0 ?
                    <>
                        <p>No hi han tracks disponibles en aquesta playlist</p>
                    </>
                    :
                    <table>
                        <tbody>
                            <ListSongs
                                tracks={props.playlistTracks}
                                onPlayTrack={props.onPlayTrack}
                                delete={handleRemoveTrackFromPlaylist}
                                add={props.add}
                            />
                        </tbody>
                    </table>
            }
        </section>
    );
};

export default PlaylistTracksCard;
