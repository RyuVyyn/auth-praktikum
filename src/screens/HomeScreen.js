import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selamat Datang!</Text>
      <Text style={styles.info}>Email: {user?.email}</Text>
      <Text style={[styles.info, { color: user?.emailVerified ? 'green' : 'red', marginBottom: 20 }]}>
        Status: {user?.emailVerified ? 'Terverifikasi' : 'Belum Verifikasi'}
      </Text>
      
      <Button title="Logout" onPress={logout} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  info: { fontSize: 16, marginBottom: 5 }
});