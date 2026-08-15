import FontAwesome from '@expo/vector-icons/FontAwesome';
import { type AudioMetadata, setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import formatTime from './radio_player_helper';
import RadioPlayerRepository from './radio_player_repository';
import { useFocusEffect } from 'expo-router';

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
    playing_next: {
        song: {
            artist: string;
            title: string;
        }
    }
};

export default function RadioPlayer() {

    const audioSource = { uri: 'https://radio.azenagroup.com/listen/club21/radio.mp3' };
    const player = useAudioPlayer(audioSource);
    const radio = useMemo(() => new RadioPlayerRepository(), []);
    const [station, setStation] = useState<StationData | null>(null);
    const [loading, setLoading] = useState(true);
    const [elapsed, setElapsed] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = () => {
        const metadata: AudioMetadata = {
            title: 'Club 21',
            artist: 'La radio de l‘été toute l‘année.'
        };

        try {
            if (station?.now_playing.song.art) {
                metadata.artworkUrl = new URL(station.now_playing.song.art).toString();
            }
        } catch {}

        player.setActiveForLockScreen(true, metadata, { isLiveStream: true });
        player.play();
    }

    const handleStop = useCallback(() => {
        player.pause();
        player.setActiveForLockScreen(false);
        setIsPlaying(false);
    }, [player]);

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

        setAudioModeAsync({
            playsInSilentMode: true,
            shouldPlayInBackground: true,
            interruptionMode: 'doNotMix'
        });

        return () => {
            isMounted = false;
            clearInterval(fetchId);
            clearInterval(tickId);
            handleStop();
        };
    }, [radio]);

    useFocusEffect(
        useCallback(() => {
            return() => {
                handleStop();
            };
        }, [handleStop])
    )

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
            handleStop();
            setIsPlaying(false);
        } else {
            player.replace(audioSource);
            handlePlay();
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
            <Text style={styles.nextTitle} numberOfLines={2}>
                A suivre : {station.playing_next.song.artist} - {station.playing_next.song.title}
            </Text>
            <View style={styles.buttons}>
                <Pressable style={styles.buttons} onPress={togglePlayback}>
                    {isPlaying ? (
                        <FontAwesome size={20} name="pause" color="white" />
                    ) : (
                        <FontAwesome size={20} name="play" color="white" />
                    )}
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    radioContainer: {
        alignItems: 'center',
        marginBottom: 5,
        padding: 5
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
        marginBottom: 8,
    },
    nextTitle: {
        fontSize: 11,
        color: '#666',
        marginBottom: 8,
        textAlign: 'center',
    },
    buttons: {
        flexDirection: 'row',
        gap: 10,
        padding: 5,
        backgroundColor: 'lightblue',
        borderRadius: 20
    },
});


