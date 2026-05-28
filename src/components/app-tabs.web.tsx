import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
} from 'expo-router/ui';
import { View } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList asChild>
        <View style={{ display: 'none' }}>
          <TabTrigger name="index" href="/" />
          <TabTrigger name="explore" href="/explore" />
        </View>
      </TabList>
    </Tabs>
  );
}
