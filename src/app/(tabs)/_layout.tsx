import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs 
            screenOptions={{ 
                tabBarActiveTintColor: 'red', headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopColor: '#000000',
                    borderTopWidth: 7
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Accueil',
                    tabBarIcon: ({ color }) => <FontAwesome size={20} name="home" color={color} />
                }}
            />
            <Tabs.Screen
                name="program"
                options={{
                    title: 'Programmes',
                    tabBarIcon: ({ color }) => <FontAwesome size={20} name="list" color={color} />
                }}
            />
            <Tabs.Screen
                name="radio"
                options={{
                    title: 'Club 21',
                    tabBarIcon: ({ color }) => <FontAwesome size={20} name="music" color={color} />
                }}
            />
        </Tabs>
    );
}
