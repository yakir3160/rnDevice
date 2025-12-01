import SqliteComponent from '../components/sqlite/SqliteComponent';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SqliteScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <SqliteComponent />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
