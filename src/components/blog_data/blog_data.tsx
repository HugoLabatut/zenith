import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatPubDate } from './blog_data_helper';
import BlogDataRepository, { RssItem } from './blog_data_repository';

export default function BlogData() {
    const articles = new BlogDataRepository();
    const [article, setArticle] = useState<RssItem[]>([]);

    useEffect(() => {
        articles.getRssFeed().then(feed => {
            setArticle(feed);
        });
    }, []);

    return(
        <View>
            {article.map((item, i) => (
                <View style={styles.article} key={`${item.guid ?? item.link ?? item.title ?? 'article'}-${i}`}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.date}>Publié le {formatPubDate(item.pubDate)}</Text>
                    <Text style={styles.desc}>{item.description}</Text>
                    <Pressable
                        style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}
                        onPress={() => {
                            if (/^https?:\/\//.test(item.link)) {
                                Linking.openURL(item.link).catch((e) => {
                                    console.warn('Impossible d‘ouvrir le lien : ', e);
                                });
                            }
                        }}
                    >
                        <Text style={styles.buttonText}>Voir l'article</Text>
                    </Pressable>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    article: {
        borderColor: '#000000',
        borderWidth: 3,
        padding: 6,
        margin: 4
    },
    title: {
        fontSize: 14,
        fontFamily: "AzenaPremierBold",
    },
    date: {
        fontSize: 9,
        color: '#5a5757',
        borderBottomWidth: 1,
        marginBottom: 5,
        paddingBottom: 5,
        fontFamily: "AzenaPremier",
    },
    desc: {
        fontSize: 11,
        borderBottomWidth: 1,
        marginBottom: 5,
        paddingBottom: 5,
        fontFamily: "AzenaPremier",
    },
    button: {
        borderWidth: 1,
        padding: 1,
        margin: 1,
        backgroundColor: '#F51010'
    },
    buttonPressed: {
        backgroundColor: '#9c0b0b'
    },
    buttonText: {
        textAlign: 'center',
        fontFamily: "AzenaPremier",
        color: 'white'
    }
});
