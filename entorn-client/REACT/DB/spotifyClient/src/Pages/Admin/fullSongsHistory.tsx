import { useEffect, useState } from "react";
import type { HistoryView } from "../../components/history/Types/HistoryView";
import { ENV } from "../../Config/env";
import HistoryCard from "../../components/history/HistoryCard";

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
            <HistoryCard history={history} showUser />
        </>
    )
}
export default FullSongsHistory;