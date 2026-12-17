import type { TrackView } from "../songs/Types/TrackView";

interface PlayingCardProps {
    trackInfo: TrackView;
    volume: number;
    onVolumeChange: (volume: number) => void;
    onStop: () => void;
}

const PlayingCard = (props: PlayingCardProps) => {

    return (
        <section className="playing-component">
            <h2>Reproduint</h2>
            <button onClick={() => props.onVolumeChange(Math.max(0, props.volume - 1))}>-</button>
            <p>Nivell: {props.volume}</p>
            <button onClick={() => props.onVolumeChange(Math.min(100, props.volume + 1))}>+</button>
            <p>{props.trackInfo.title}</p>
            <p className="generated-audio-note">Melodia sintètica aleatòria</p>
            <button onClick={props.onStop}>Stop</button>
        </section>
    )
}

export default PlayingCard;