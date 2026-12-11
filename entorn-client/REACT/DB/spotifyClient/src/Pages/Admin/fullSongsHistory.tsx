import { useEffect, useState } from "react";
import type { HistoryView } from "../../components/history/Types/HistoryView";
import { ENV } from "../../Config/env";
import { formatDuration } from "../Authenticated/Play";

const FullSongsHistory = () => {

    const [history, setHistory] = useState<HistoryView[]>([]);

    async function carregarDadesHistory() {
        const resposta = await fetch(`${ENV.API_BASE_URL}/history`);

        if (!resposta.ok) {
            return false;
        }

        const llista: HistoryView[] = await resposta.json();
        setHistory(llista);
    }

    useEffect(
        () => {
            carregarDadesHistory();
        }, []
    )

    return (
        <>
            <table>
                <tbody>
                    {history.map((song, index) => (
                        <tr key={index}>
                            <td>{song.title}</td>
                            <td>{song.artist}</td>
                            <td>{formatDuration(song.duration)}</td>
                            <td>{song.playedTime}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}
export default FullSongsHistory;