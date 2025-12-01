import Media from '../components/Media';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MediaScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Media />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
