import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs 
            screenOptions={{ 
                tabBarActiveTintColor: 'orange', headerShown: true,
                tabBarInactiveTintColor: 'lightblue',
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    shadowColor: '#666666',
                    shadowRadius: 10,
                    shadowOpacity: 0.3
                },
                animation: 'shift',
                transitionSpec: {
                    animation: 'timing',
                    config: {
                        duration: 200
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
                name="radio"
                options={{
                    title: 'Club 21',
                    tabBarIcon: ({ color }) => <FontAwesome size={20} name="music" color={color} />
                }}
            />
        </Tabs>
    );
}
