import RadioPlayerRepository from "./radio_player_repository";
import { useMemo, useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import formatHour, { formatPlayedAt } from './radio_player_helper';

type PreviousTitle = {
    played_at: number;
    song: {
        id: number;
        artist: string;
        title: string;
    };
}

export default function RadioPreviousTitles() {
    const radio = useMemo(() => new RadioPlayerRepository(), []);
    const [previousTitles, setPreviousTitles] = useState<PreviousTitle[]>([]);

    useEffect(() => {
        let isMounted = true;

        const fetchPreviousTitles = async () => {
            const data = await radio.getPreviousTitle();
            if (!isMounted) return;

            setPreviousTitles(data);
        }

        fetchPreviousTitles();
        const fetchId = setInterval(fetchPreviousTitles, 10000);

        return () => {
            isMounted = false;
        };
    }, [radio]);

    return(
        <View>
            {previousTitles.map((item) => (
                <View style={styles.tracklist} key={`${item.song.id}-${item.played_at}`}>
                    <Text style={styles.hour}>{formatPlayedAt(item.played_at)}</Text><Text>{item.song.artist} - {item.song.title}</Text>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    tracklist: {
        flex: 1,
        borderColor: '#6a6969',
        borderWidth: 0.5,
        margin: 5,
        padding: 3
    },
    hour: {
        fontWeight: 'bold'
    }
});

