import { useEffect, useState } from 'react'
import { View, Text, FlatList, Button, StyleSheet } from 'react-native'
import { db } from '../firebaseConfig'
import { collection, getDocs } from 'firebase/firestore'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import { TouchableOpacity } from 'react-native'

type Mahasiswa = {
  id: string
  nama: string
  nim: string
  fakultas: string
  prodi: string
  angkatan: string
}

export default function MahasiswaScreen() {
  const [data, setData] = useState<Mahasiswa[]>([])

  async function fetchData() {
    const snapshot = await getDocs(collection(db, 'mahasiswa'))
    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Mahasiswa[]

    setData(list)
  }

  async function logout() {
    await AsyncStorage.removeItem('user')
    router.replace('/auth')
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <View style={styles.container}>
      {/* List Container */}
      <View style={styles.listContainer}>
        <Text style={styles.title}>Data Mahasiswa</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text>Nama: {item.nama}</Text>
              <Text>NIM: {item.nim}</Text>
              <Text>Fakultas: {item.fakultas}</Text>
              <Text>Prodi: {item.prodi}</Text>
              <Text>Angkatan: {item.angkatan}</Text>
            </View>
          )}
        />
      </View>

      {/* Logout Button at Bottom */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  footer: {
    paddingVertical: 10,
  },

  logoutButton: {
    backgroundColor: '#E53935', // red
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
})
