import { useState } from 'react'
import { View, Text, TextInput, Button } from 'react-native'
import { auth } from '../firebaseConfig'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  User,
} from 'firebase/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'

export default function AuthScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function saveUser(user: User) {
    await AsyncStorage.setItem('user', JSON.stringify(user))
  }

  function onLogin() {
    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        saveUser(res.user)
        router.replace('/mahasiswa')
      })
      .catch((err) => alert(err.message))
  }

  function onRegister() {
    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        saveUser(res.user)
        router.replace('/mahasiswa')
      })
      .catch((err) => alert(err.message))
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Login / Register</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginVertical: 5 }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginVertical: 5 }}
      />

      <Button title="Login" onPress={onLogin} />
      <View style={{ height: 10 }} />
      <Button title="Register" onPress={onRegister} />
    </View>
  )
}
