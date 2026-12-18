import { useEffect, useRef, useState } from "react";
import type { HistoryCreate } from "../../APIManagement/History/Interfaces/HistoryCreate";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import PlayingCard from "../../components/playing/PlayingCard";
import PlaylistCard from "../../components/playlists/PlaylistCard";
import ListSongs from "../../components/songs/ListSongs";
import SongCard from "../../components/songs/SongCard";
import type { Like } from "../../components/songs/Types/likes";
import type { TrackView } from "../../components/songs/Types/TrackView";
import { ENV } from "../../Config/env";
import type { HistoryView } from "../../components/history/Types/HistoryView";
import HistoryCard from "../../components/history/HistoryCard";
import { PostLike } from "../../APIManagement/Likes/PostLike";
import { GetLike } from "../../APIManagement/Likes/GetLike";
import type { LikeCreate } from "../../APIManagement/Likes/Interfaces/LikeCreate";
import { GetIdUser } from "../../APIManagement/Users/userFunctions";
import type { GETPlaylistTracks } from "../../APIManagement/PlaylistTracks/Interfaces/PlaylistTracks";
import { carregarDadesPlaylist } from "../../APIManagement/PlaylistTracks/CarregarDadesPlaylist";
import type { GETPlaylistTrack } from "../../APIManagement/PlaylistTracks/Interfaces/PlaylistTrack";
import { deletePlaylistTrack } from "../../APIManagement/PlaylistTracks/DeletePlaylistTracks";
import { PostPlaylistTrack } from "../../APIManagement/PlaylistTracks/CreatePlaylistTrack";
import { playGeneratedTune, type GeneratedTuneController } from "../../components/playing/playGeneratedTune";





export function formatDuration(duration: number): string {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    return `${minutes}:${seconds}`;
}

const Play = () => {

    const [tracks, setTracks] = useState<GETTrack[]>([]);

    const [history, setHistory] = useState<HistoryView[]>([]);

    const [playlistTracks, setPlaylistTracks] = useState<GETPlaylistTracks[]>([]);

    const [selectedPlaylistTitle, setSelectedPlaylistTitle] = useState('');

    const [track, setTrack] = useState<TrackView | null>(null);

    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);

    const [volume, setVolume] = useState(50);

    const generatedAudio = useRef<GeneratedTuneController | null>(null);

    function startGeneratedAudio() {
        generatedAudio.current?.stop();
        generatedAudio.current = playGeneratedTune(volume / 100);
    }

    function handleVolumeChange(nextVolume: number) {
        setVolume(nextVolume);
        generatedAudio.current?.setVolume(nextVolume / 100);
    }

    function stopAudio() {
        generatedAudio.current?.stop();
        generatedAudio.current = null;
    }

    async function carregarDadesTrack() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const listTrack: GETTrack[] = await resposta.json() as GETTrack[];
        setTracks(listTrack);
    }

    async function handleSelectPlaylist(playlistId: string, playlistTitle: string) {
        if (selectedPlaylistId === playlistId) {
            setSelectedPlaylistId(null);
            setSelectedPlaylistTitle('');
            setPlaylistTracks([]);
            return;
        }
        setSelectedPlaylistId(playlistId);
        setSelectedPlaylistTitle(playlistTitle);
        setPlaylistTracks([]);
        const resposta = await carregarDadesPlaylist(playlistId);
        const llista: GETPlaylistTracks[] = await resposta.json();
        setPlaylistTracks(llista);
    }

    function handleDeletePlaylist(playlistId: string) {
        if (selectedPlaylistId === playlistId) {
            setSelectedPlaylistId(null);
            setSelectedPlaylistTitle('');
            setPlaylistTracks([]);
        }
    }

    function handleUpdatePlaylist(playlistId: string, playlistTitle: string) {
        if (selectedPlaylistId === playlistId) {
            setSelectedPlaylistTitle(playlistTitle);
        }
    }

    useEffect(
        () => {
            carregarDadesTrack();
            return () => generatedAudio.current?.stop();
        }, []
    )


    async function handleClickRandomSong() {
        if (tracks.length === 0) {
            return;
        }

        startGeneratedAudio();
        const randomIndex = Math.floor(Math.random() * tracks.length);
        const randomReproduccions = Math.floor(Math.random() * 5000);
        const totalLikes = await GetLike(tracks[randomIndex].id);
        const trackRandom: TrackView = {
            ...tracks[randomIndex],
            "likes": {
                "like": false,
                "totalLikes": totalLikes
            },
            "reproduccions": randomReproduccions,
        }

        setTrack(trackRandom);
    }

    async function incrementarReproduccions(trackId: string) {
        const totalLikes = await GetLike(trackId);
        const tr = (prev: TrackView | null): TrackView | null => {
            if (!prev) { return null }
            return {
                ...prev,
                "reproduccions": prev.reproduccions + 1,
                likes: {
                    like: false,
                    totalLikes: totalLikes
                }
            }
        }
        setTrack(tr);

        const newHistory: HistoryCreate = {
            user_id: GetIdUser(),
            track_id: trackId
        }

        const response: Response = await fetch(
            `${ENV.API_BASE_URL}/tracks/user/history`,
            {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(newHistory)
            })
        if (!response.ok) {
            return false
        }
        const result = await response.json();
        console.log(result)
    }

    async function gestionarLikes() {
        const tr = (prev: TrackView | null): TrackView | null => {
            if (!prev) { return null; }

            let increment: number = 1;
            if (prev.likes.like) {
                increment = -1;
            }
            const likeObj: Like = {
                like: !prev.likes.like,
                totalLikes: prev.likes.totalLikes + increment
            }

            return {
                ...prev,
                "likes": likeObj
            }
        }
        setTrack(tr);

        const likeTrack: 1 | -1 = track?.likes.like ? -1 : 1;
        const newLike: LikeCreate = {
            user_id: GetIdUser(),
            track_id: track?.id,
            likeTrack: likeTrack
        };
        await PostLike(newLike);
    }


    function gestionarReproduccio() {
        if (track) {
            startGeneratedAudio();
            incrementarReproduccions(track.id);
        }

        setTrack(track);
    }

    function afegirAlHistorial(song: { title: string, artist: string, duration: number }) {
        setHistory(prev => [
            {
                title: song.title,
                artist: song.artist,
                duration: song.duration,
                playedTime: new Date().toISOString()
            },
            ...prev
        ]);
    }

    async function handlePlayTrack(selectedTrack: GETTrack): Promise<void> {
        startGeneratedAudio();
        const totalLikes = await GetLike(selectedTrack.id);
        setTrack({
            ...selectedTrack,
            reproduccions: 0,
            likes: {
                like: false,
                totalLikes: totalLikes
            }
        });

        afegirAlHistorial(selectedTrack);
        incrementarReproduccions(selectedTrack.id);
    }

    async function handleDeletePlaylistTrack(playlistTrack: GETPlaylistTrack): Promise<void> {
        await deletePlaylistTrack(playlistTrack);
        const resposta = await carregarDadesPlaylist(playlistTrack.playlist_id);
        const llista: GETPlaylistTracks[] = await resposta.json();
        setPlaylistTracks(llista);
    }

    async function addSongToPlaylist(playlistTrack: GETPlaylistTrack): Promise<void> {
        await PostPlaylistTrack(playlistTrack);
        const resposta = await carregarDadesPlaylist(playlistTrack.playlist_id);
        const llista: GETPlaylistTracks[] = await resposta.json();
        setPlaylistTracks(llista);
    }

    return (
        <>
            <main className="play-page">
                {
                    tracks.length > 0 ?
                        <table className="track-catalogue">
                            <thead>
                                <title>ListSong</title>
                            </thead>
                            <tbody>
                                <ListSongs
                                    tracks={tracks}
                                    onPlayTrack={handlePlayTrack}
                                    add={selectedPlaylistId
                                        ? (trackId) => addSongToPlaylist(
                                            {
                                                playlist_id: selectedPlaylistId,
                                                track_id: trackId
                                            }
                                        )
                                        : undefined}
                                    trackIdsInPlaylist={playlistTracks.map((playlistTrack) => playlistTrack.id)}
                                />
                            </tbody>
                        </table>
                        : <p>
                            No track available
                        </p>
                }
                <PlaylistCard
                    onSelectPlaylist={handleSelectPlaylist}
                    onDeletePlaylist={handleDeletePlaylist}
                    onUpdatePlaylist={handleUpdatePlaylist}
                    selectedPlaylistTitle={selectedPlaylistTitle}
                    playlistTracks={playlistTracks}
                    onPlayTrack={handlePlayTrack}
                    delete={handleDeletePlaylistTrack}
                />
                {
                    track === null ?
                        <aside className="now-playing">
                            <p>No s'esta reproduint cap Track</p>
                            <button onClick={handleClickRandomSong}>Random track</button>
                        </aside> :

                        <aside className="now-playing">
                            <h1>Spotify Song</h1>
                            <SongCard trackInfo={track}
                                play={() => gestionarReproduccio()}
                                like={() => gestionarLikes()}
                            />
                            <PlayingCard
                                trackInfo={track}
                                volume={volume}
                                onVolumeChange={handleVolumeChange}
                                onStop={() => {
                                    stopAudio();
                                    setTrack(null);
                                }} />
                            <HistoryCard history={history} />
                        </aside>
                }
            </main>
        </>
    )
}

export default Play;