import ListSongs from "../songs/ListSongs";
import type { PlaylistTracksCardProps } from "./Types/PlaylistTracksCardProps";

const PlaylistTracksCard = (props: PlaylistTracksCardProps) => {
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
                            />
                        </tbody>
                    </table>
            }
        </section>
    );
};

export default PlaylistTracksCard;
