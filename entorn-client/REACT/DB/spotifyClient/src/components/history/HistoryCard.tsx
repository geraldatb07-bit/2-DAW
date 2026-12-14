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
                        <th>Usuari</th>
                    </tr>
                </thead>
                <tbody>
                    {props.history.map((song, index) => (
                        <tr key={index}>
                            <td>{song.title}</td>
                            <td>{song.artist}</td>
                            <td>{formatDuration(song.duration)}</td>
                            <td>{song.playedTime}</td>
                            <td>{song.user}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default HistoryCard;