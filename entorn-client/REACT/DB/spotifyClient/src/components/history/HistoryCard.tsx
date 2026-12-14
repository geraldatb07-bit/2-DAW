import { formatDuration } from "../../Pages/Authenticated/Play";
import type { HistoryCardProps } from "./Types/HistoryCardProps";


const HistoryCard = (props: HistoryCardProps) => {

    return (
        <section className="history-component">
            <h2>Historial de cançons</h2>
            <table>
                <thead>
                    <tr>
                        <th>Cançó</th>
                        <th>Artista</th>
                        <th>Durada</th>
                        <th>Data</th>
                        {props.showUser && <th>Correu de l'usuari</th>}
                    </tr>
                </thead>
                <tbody>
                    {props.history.map((song, index) => (
                        <tr key={index}>
                            <td>{song.title}</td>
                            <td>{song.artist}</td>
                            <td>{formatDuration(song.duration)}</td>
                            <td>{new Date(song.playedTime).toLocaleString("ca-ES")}</td>
                            {props.showUser && <td>{song.user ?? "No disponible"}</td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default HistoryCard;