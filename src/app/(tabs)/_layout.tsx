import { Tabs } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';


export default function TabLayout() {
    return (
        <NativeTabs 
            backgroundColor={Platform.select({
                android: '#F0F0F0',
                ios: undefined
            })}
            shadowColor={Platform.select({
                android: 'black',
                ios: 'transparent'
            })}
            tintColor="#E26900"
            indicatorColor={Platform.select({
                android: '#DDE5FF',
                ios: undefined
            })}
            labelStyle={{
                fontFamily: 'AzenaPremier',
                color: '#55555'
            }}
            blurEffect={Platform.select({
                ios: 'systemMaterial',
                android: undefined
            })}
        >
            <NativeTabs.Trigger name="index" disableScrollToTop>
                <NativeTabs.Trigger.Label>zén!th</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="tv.fill" md="tv" />
            </NativeTabs.Trigger>
            { /*

            Réactiver pour la v1.1

            <NativeTabs.Trigger name="radio" disableScrollToTop>
                <NativeTabs.Trigger.Label>Club 21</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="radio.fill" md="radio" />
            </NativeTabs.Trigger>



            */ }
            <NativeTabs.Trigger name="community" disableScrollToTop>
                <NativeTabs.Trigger.Label>Communauté</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="person.3.fill" md="group" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="settings" disableScrollToTop>
                <NativeTabs.Trigger.Label>Paramètres</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
