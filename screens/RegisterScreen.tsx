import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useForm } from '../hooks/useForm';
import type { FormErrors } from '../hooks/useForm';

interface RegisterValues {
  nombre: string;
  email: string;
  password: string;
}

function validate(values: RegisterValues): FormErrors<RegisterValues> {
  const errors: FormErrors<RegisterValues> = {};

  const nombre = values.nombre.trim();
  if (nombre === '') {
    errors.nombre = 'El nombre no puede estar vacío';
  } else if (nombre.length < 3) {
    errors.nombre = 'El nombre debe tener al menos 3 caracteres';
  } else if (nombre.length > 30) {
    errors.nombre = 'El nombre no puede superar los 30 caracteres';
  }

  const email = values.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    errors.email = 'El email no puede estar vacío';
  } else if (email.length < 6) {
    errors.email = 'El email debe tener al menos 6 caracteres';
  } else if (email.length > 40) {
    errors.email = 'El email no puede superar los 40 caracteres';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Ingresa un email válido';
  }

  if (!values.password || values.password.length < 8) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres';
  } else if (values.password.length > 20) {
    errors.password = 'La contraseña no puede superar los 20 caracteres';
  }

  return errors;
}

export default function RegisterScreen() {
  const { values, errors, handleChange, isValid, resetForm } = useForm<RegisterValues>(
    { nombre: '', email: '', password: '' },
    validate
  );

  const handleSubmit = () => {
    console.log('Formulario enviado:', values);
    resetForm();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>

      <View style={styles.form}>
        <View style={styles.inputWrapper}>
          <Ionicons name="person-outline" size={18} color="#8a94a6" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Your name"
            placeholderTextColor="#8a94a6"
            value={values.nombre}
            onChangeText={(text) => handleChange('nombre', text)}
          />
        </View>
        {errors.nombre && <Text style={styles.error}>{errors.nombre}</Text>}

        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={18} color="#8a94a6" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Your e-mail"
            placeholderTextColor="#8a94a6"
            autoCapitalize="none"
            keyboardType="email-address"
            value={values.email}
            onChangeText={(text) => handleChange('email', text)}
          />
        </View>
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={18} color="#8a94a6" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Create password"
            placeholderTextColor="#8a94a6"
            secureTextEntry
            value={values.password}
            onChangeText={(text) => handleChange('password', text)}
          />
        </View>
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <TouchableOpacity
          style={[styles.button, !isValid && styles.buttonDisabled]}
          disabled={!isValid}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Create account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1d4fe0',
    paddingHorizontal: 28,
    justifyContent: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 32,
  },
  form: {
    width: '100%',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef1f6',
    borderRadius: 30,
    paddingHorizontal: 18,
    height: 52,
    marginBottom: 6,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  error: {
    color: '#ffd6d6',
    fontSize: 12,
    marginBottom: 10,
    marginLeft: 16,
  },
  button: {
    backgroundColor: '#f5a623',
    borderRadius: 30,
    height: 52,
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#f5c98a',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});