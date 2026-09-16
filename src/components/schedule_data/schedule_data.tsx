import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatProgDate } from './schedule_data_helper';
import ScheduleDataRepository, { XMLTVItem } from './schedule_data_repository';

export default function ScheduleData() {
    const programmes = new ScheduleDataRepository();
    const [program, setProgram] = useState<XMLTVItem[]>([]);

    useEffect(() => {
        programmes.getSchedule().then(feed => {
            setProgram(feed);
        });
    }, []);

    return(
        <View>
        {program.slice(0, 5).map((item, i) => (
            <View style={styles.program} key={`${item.start}-${item.channel}-${i}`}>
                <Text style={styles.date}>{formatProgDate(item.start)}</Text>
                {item.isNew && (<Text style={styles.new}>Inédit</Text>)}
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.desc}>{item.description || 'Aucune description pour ce programme'}</Text>
            </View>
        ))}
        </View>
    );
}

const styles = StyleSheet.create({
    program: {
        borderColor: '#000000',
        borderWidth: 3,
        padding: 6,
        margin: 4
    },
    title: {
        fontSize: 18,
        borderBottomWidth: 1,
        marginBottom: 5,
        paddingBottom: 5,
        fontFamily: "AzenaPremierBold",
    },
    date: {
        fontSize: 12,
        color: '#5a5757',
        borderBottomWidth: 1,
        marginBottom: 5,
        paddingBottom: 5,
        fontFamily: "AzenaPremier",
    },
    desc: {
        fontSize: 11,
        fontFamily: "AzenaPremier",
    },
    new: {
        fontSize: 11,
        fontFamily: "AzenaPremierBold",
        padding: 1,
        borderColor: 'black',
        borderWidth: 2,
        width: 40,
        textAlign: 'center',
        justifyContent: 'center'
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