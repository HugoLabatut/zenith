import { useFocusEffect } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { useCallback } from "react";
import { StyleSheet, View } from "react-native";

const videoSource = 'https://live.azenagroup.com/zenith/index.m3u8';

export default function VideoViewer() {
    const player = useVideoPlayer(videoSource, player => {
        player.loop = true;
    });

    const stopVideo = useCallback(() => {
        try {
            player.pause();
        } catch (e) {}
    }, [player]);

    useFocusEffect(
        useCallback(() => {
            return () => {
                stopVideo();
            };
        }, [stopVideo])
    );

    return(
        <View style={styles.viewerContainer}>
            <VideoView 
                style={styles.viewerStyle}
                player={player}
                fullscreenOptions={{ enable: true }}
                allowsPictureInPicture
            />
        </View>
    );
}

const styles = StyleSheet.create({
    viewerStyle: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: "#000000",
        borderColor: "#000000",
        borderWidth: 5
    },
    viewerContainer: {
        width: '100%'
    },
    title: {
        fontSize: 26,
        fontFamily: "AzenaPremier",
        alignItems: 'flex-start',
        fontWeight: 'bold'
    }
})

