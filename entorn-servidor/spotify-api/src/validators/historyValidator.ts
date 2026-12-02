import { History } from "../interfaces/History/history";


export function isValidHistory(history: History): boolean {
    if (!history) {
        return false;
    }

    if (!history.user_id || !history.track_id) {
        return false
    }

    return true;

}