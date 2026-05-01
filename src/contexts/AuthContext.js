import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { AppState, Alert } from 'react-native';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import * as SecureStore from 'expo-secure-store';
import { auth } from '../config/firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const backgroundTimeRef = useRef(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const token = await u.getIdToken();
        await SecureStore.setItemAsync('auth_token', token);
      } else {
        await SecureStore.deleteItemAsync('auth_token');
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const logout = async () => {
    await signOut(auth);
    await SecureStore.deleteItemAsync('auth_token');
    
  };
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState.match(/inactive|background/)) {
        backgroundTimeRef.current = Date.now();
      } 
      else if (nextAppState === 'active') {
        
        if (backgroundTimeRef.current && user) {
          const currentTime = Date.now();
          const timeAway = currentTime - backgroundTimeRef.current;
          const IDLE_LIMIT = 300000;

          if (timeAway > IDLE_LIMIT) {
            logout();
            Alert.alert(
              'Sesi Berakhir', 
              'Anda telah otomatis logout karena tidak ada aktivitas lebih dari 5 menit. Silakan login kembali.'
            );
          }
        }
        
        backgroundTimeRef.current = null;
      }
    });

    return () => {
      subscription.remove();
    };
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}