import { NativeTabs, Icon, VectorIcon, Label } from 'expo-router/unstable-native-tabs';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import dbConfig from '../components/sqlite/dbConfig';
import { Ionicons } from '@expo/vector-icons';

export default function Layout() {
  useEffect(() => {
    dbConfig()
      .then(() => {
        console.log('Database setup complete');
      })
      .catch(error => {
        console.error('Database setup failed: ', error);
      })
  }, []);

  const colorScheme = useColorScheme();
  const textColor = colorScheme === 'dark' ? 'white' : 'black';
  const activeColor = "#00cc99";

  return (
    <NativeTabs
      labelStyle={{
        default: { color: textColor },
        selected: { color: activeColor }
      }}
      tintColor={activeColor}
    >
      <NativeTabs.Trigger name="index">
        <Label>Home</Label>
        <Icon src={<VectorIcon family={Ionicons} name="home" />} />
      </NativeTabs.Trigger>
      
      <NativeTabs.Trigger name="location">
        <Label>Location</Label>
        <Icon src={<VectorIcon family={Ionicons} name="location" />} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="media">
        <Label>Media</Label>
        <Icon src={<VectorIcon family={Ionicons} name="images" />} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="sqlite">
        <Label>SQLite</Label>
        <Icon src={<VectorIcon family={Ionicons} name="server" />} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="chatbot">
        <Label>Chatbot</Label>
        <Icon src={<VectorIcon family={Ionicons} name="chatbubbles" />} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
