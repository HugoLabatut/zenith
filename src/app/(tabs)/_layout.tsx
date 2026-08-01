import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs 
            screenOptions={{ 
                tabBarActiveTintColor: 'red', headerShown: true,
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopColor: '#000000',
                    borderTopWidth: 5,
                },
                animation: 'shift',
                transitionSpec: {
                    animation: 'timing',
                    config: {
                        duration: 250
                    }
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'zén!th',
                    tabBarIcon: ({ color }) => <FontAwesome size={20} name="tv" color={color} />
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
