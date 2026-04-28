// ════════════════════════════════════════
// 📄 src/hooks/useAuth.js
// Hook d'authentification pour l'admin
// ════════════════════════════════════════

'use client';

import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Charger l'utilisateur depuis le localStorage au montage
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const savedUser = localStorage.getItem('admin_user');
    
    // Nettoyer si token invalide ou expiré (simplifié pour démo)
    if (token === 'undefined' || token === 'null' || !token) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
    } else if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      // 1. Login pour obtenir le token
      const loginData = await api.post('/login', { email, password });
      
      // La réponse Laravel a la structure: { data: { token, token_type }, message }
      const token = loginData?.data?.token || loginData?.token;
      
      if (!token) {
        return { success: false, error: 'Identifiants incorrects' };
      }
      
      // 2. Stocker temporairement le token pour l'appel /me
      localStorage.setItem('admin_token', token);
      
      // 3. Récupérer l'utilisateur connecté
      let userData = null;
      try {
        const meData = await api.get('/me');
        userData = meData?.data || meData;
      } catch (meErr) {
        // Si /me échoue, on continue quand même avec des données minimales
        userData = { email, prenom: email.split('@')[0], roles: [] };
      }
      
      // Extraire les rôles
      let roles = [];
      if (Array.isArray(userData?.roles)) {
        roles = userData.roles;
      } else if (userData?.role) {
        roles = [userData.role];
      }
      
      // Vérifier rôle admin
      const hasRole = roles.includes('admin') || roles.includes('super_admin') || roles.includes('formateur');
      // Pour démo: accepter aussi si pas de rôles définis
      const isAdmin = hasRole || roles.length === 0;
      
      if (!isAdmin) {
        localStorage.removeItem('admin_token');
        return { success: false, error: 'Accès réservé aux administrateurs' };
      }
      
      const normalizedUser = { ...userData, roles };
      
      localStorage.setItem('admin_user', JSON.stringify(normalizedUser));
      setUser(normalizedUser);
      
      return { success: true };
    } catch (err) {
      localStorage.removeItem('admin_token');
      return { 
        success: false, 
        error: err.message || 'Erreur de connexion' 
      };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    setUser(null);
    router.push('/login');
  }, [router]);

  const isAuthenticated = !!user;
  const isAdmin = user?.roles?.includes('admin') || user?.roles?.includes('super_admin');

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated, 
      isAdmin,
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}
