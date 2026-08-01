import { useVideoPlayer, VideoView } from "expo-video";
import { StyleSheet, View } from "react-native";

const videoSource = 'http://live.azenagroup.com:8670/zenith/index.m3u8';

export default function VideoViewer() {
    const player = useVideoPlayer(videoSource, player => {
        player.loop = true;
    });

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
        backgroundColor: "#000000"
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

