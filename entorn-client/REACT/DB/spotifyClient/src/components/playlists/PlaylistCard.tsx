import type { PlaylistCardProps } from "./Types/PlaylistCardProps";
import PlaylistTracksCard from "../playlistTracks/PlaylistTracksCard";
import type { PlaylistFormState } from "./Types/PlaylistFormState";
import { useEffect, useState } from "react";
import AddPlaylistForm from "./AddPlaylistForm";
import type { PlaylistCreate } from "../../APIManagement/Playlists/Interfaces/PlaylistCreate";
import { PostPlaylist } from "../../APIManagement/Playlists/PostPlaylist";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/GETPlaylist";
import { ENV } from "../../Config/env";
import type { Playlist } from "../../Model/Playlist";
import { PutPlaylist } from "../../APIManagement/Playlists/PutPlaylist";
import { DeletePlaylist } from "../../APIManagement/Playlists/DeletePlaylist";

const PlaylistCard = (props: PlaylistCardProps) => {

    const [newPlaylist, setNewPlaylist] = useState<PlaylistFormState>({ mode: "none" });

    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);


    async function carregarDadesPlaylist() {
        const resposta = await fetch(`${ENV.API_BASE_URL}/playlists`);

        if (!resposta.ok) {
            return false;
        }

        const llista: GETPlaylist[] = await resposta.json();
        setPlaylists(llista);
    }

    function addPlaylist() {
        setNewPlaylist({ mode: "new" })
    }

    function editar(p: Playlist) {
        setNewPlaylist(
            {
                mode: "edit",
                playlist: p
            }
        );
    }

    async function save(p: PlaylistCreate) {
        await PostPlaylist(p);
        await carregarDadesPlaylist();
        setNewPlaylist({ mode: "none" });
    }

    async function update(p: PlaylistCreate) {
        const id = newPlaylist.mode === "edit" ? newPlaylist.playlist.id : "";
        await PutPlaylist(id, p);
        await carregarDadesPlaylist();
        props.onUpdatePlaylist(id, p.title);
        setNewPlaylist({ mode: "none" });
    }

    async function deletePlaylist(id: string) {
        await DeletePlaylist(id);
        await carregarDadesPlaylist();
        props.onDeletePlaylist(id);
    }

    useEffect(
        () => {
            carregarDadesPlaylist();
        }, []
    )


    return (
        <section className="playlist-component">
            <h2>Llistes de reproducció</h2>

            {
                playlists.length === 0 ?
                    <>
                        <p>No hi ha playlists disponibles</p>
                    </>
                    :
                    (
                        <ul>
                            {playlists.map(playlist => (
                                <li key={playlist.id}>
                                    {playlist.title}
                                    <button onClick={() => props.onSelectPlaylist(playlist.id, playlist.title)}>Select</button>
                                    {<button onClick={() => editar(playlist)}>Edit</button>}
                                    {<button onClick={() => deletePlaylist(playlist.id)}>Delete</button>}
                                </li>
                            ))}
                        </ul>
                    )
            }
            {
                props.selectedPlaylistTitle !== "" ?
                <>
                    <PlaylistTracksCard
                        title={props.selectedPlaylistTitle}
                        playlistTracks={props.playlistTracks}
                        onPlayTrack={props.onPlayTrack}
                        delete={props.delete}
                    />
                </>:null
            }
            {
                newPlaylist.mode === "new" ?
                    <AddPlaylistForm submit={(p) => save(p)} /> :
                    newPlaylist.mode === "edit" ?
                        <AddPlaylistForm
                            submit={(p) => update(p)}
                            playlist={newPlaylist.playlist}
                        /> :
                        <button onClick={addPlaylist}>Crear</button>

            }
        </section>
    );
};

export default PlaylistCard;