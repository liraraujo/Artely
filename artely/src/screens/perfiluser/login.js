import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert, 
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert("Preencha email e senha");
      return;
    }

    // Navegação mockada
    navigation.navigate("Rotas");
  }

  return (
    <SafeAreaView style={styles.background}>
      <View style={styles.container}>
      
        <Image
          source={require('../../../assets/artely logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Login</Text>
        <Text style={styles.message}>Entre para explorar a nossa comunidade!</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="#8B0000" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#8B0000"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#8B0000" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#8B0000"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.registerLink} 
          onPress={() => navigation.navigate('Cadastro')}
        >
          <Text style={styles.registerText}>Não tem conta? Cadastre-se aqui.</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#fff5e6',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#8B0000',
    marginBottom: 5,
    marginTop: 10,
    letterSpacing: 1,
    textShadowColor: 'rgba(139, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  message: {
    fontSize: 16,
    color: '#8B0000',
    marginBottom: 40,
    textAlign: 'center',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderRadius: 3,
    marginBottom: 20,  },
    inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 18,
    fontSize: 16,
    color: '#8B0000',
    fontWeight: '600',
  },
  registerLink: {
    marginTop: 20,
    padding: 12,
  
  },
  registerText: {
    color: '#8B0000',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  button: {
    width: '100%',
    backgroundColor: '#8B0000',
    borderRadius: 3,
    padding: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 18,
    marginRight: 8,
    letterSpacing: 0.5,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 5,
    marginTop: 80,
  },
});