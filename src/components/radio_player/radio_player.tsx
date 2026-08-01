import { useAudioPlayer } from 'expo-audio';
import { useEffect, useMemo, useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';
import RadioPlayerRepository from './radio_player_repository';

const audioSource = { uri: 'https://radio.azenagroup.com/listen/club21/radio.mp3' };

type StationData = {
    station: {
        name: string;
    };
    now_playing: {
        duration: number;
        elapsed: number;
        song: {
            artist: string;
            title: string;
            art: string | null;
        };
    };
};

function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

export default function RadioPlayer() {
    const player = useAudioPlayer(audioSource);
    const radio = useMemo(() => new RadioPlayerRepository(), []);
    const [station, setStation] = useState<StationData | null>(null);
    const [loading, setLoading] = useState(true);
    const [elapsed, setElapsed] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchStation = async () => {
            const data = await radio.getStation();
            if (!isMounted) return;

            setStation(data);
            setLoading(false);
            setElapsed(data?.now_playing.elapsed ?? 0);
        }
        
        fetchStation();
        const fetchId = setInterval(fetchStation, 10000);

        const tickId = setInterval(() => {
            setElapsed(prev => prev + 1);
        }, 1000);

        return () => {
            isMounted = false;
            clearInterval(fetchId);
            clearInterval(tickId);
        };
    }, [radio]);

    if (loading) {
        return(
            <View>
                <Text>Chargement en cours...</Text>
            </View>
        );
    }

    if (station === null) {
        return(
            <View>
                <Text>Radio indisponible.</Text>
            </View>
        );
    }

    const togglePlayback = () => {
         if (isPlaying) {
            player.pause();
            setIsPlaying(false);
        } else {
            player.replace(audioSource);
            player.play();
            setIsPlaying(true);
        }
    }

    return(
        <View style={styles.radioContainer}>
            <Image 
                source={{ uri: station.now_playing.song.art || undefined }} 
                style={styles.cover} 
            />
            <Text style={styles.songTitle} numberOfLines={2}>
                {station.now_playing.song.artist} - {station.now_playing.song.title}
            </Text>
            <Text style={styles.progress}>
                {formatTime(elapsed)} - {formatTime(station.now_playing.duration)}
            </Text>
            <View style={styles.buttons}>
                <Button title={isPlaying ? "Pause" : "Ecouter"} onPress={togglePlayback} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    radioContainer: {
        alignItems: 'center',
    },
    cover: {
        width: 200,
        height: 200,
        marginBottom: 12,
    },
    songTitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 8,
    },
    progress: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    buttons: {
        flexDirection: 'row',
        gap: 10,
    }
});


