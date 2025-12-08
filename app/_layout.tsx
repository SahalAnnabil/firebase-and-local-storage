import { Stack } from 'expo-router'
import { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function RootLayout() {
  const [initialRoute, setInitialRoute] = useState<string | null>(null)

  useEffect(() => {
    async function checkUser() {
      const user = await AsyncStorage.getItem('user')

      if (user) {
        setInitialRoute('mahasiswa')
      } else {
        setInitialRoute('auth')
      }
    }

    checkUser()
  }, [])

  if (!initialRoute) return null

  return (
    <Stack
      screenOptions={{ headerShown: false }}
      initialRouteName={initialRoute}
    >
      <Stack.Screen name="auth" />
      <Stack.Screen name="mahasiswa" />
    </Stack>
  )
}
