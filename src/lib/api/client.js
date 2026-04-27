// ════════════════════════════════════════
// 📄 src/lib/api/client.js
// Client API pour communiquer avec le backend Laravel
// ════════════════════════════════════════

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

/**
 * Récupère le token d'authentification depuis localStorage
 */
function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('admin_token');
}

/**
 * Effectue une requête API avec gestion du token
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  // Détecter si on envoie du FormData
  const isFormData = options.body instanceof FormData;

  const headers = {
    'Accept': 'application/json',
    ...(!isFormData && { 'Content-Type': 'application/json' }), // Ne pas mettre pour FormData
    ...options.headers,
  };

  // Ne pas envoyer le token sur les routes publiques
  const publicRoutes = ['/login', '/register'];
  const isPublicRoute = publicRoutes.some(route => endpoint === route);
  
  const token = getToken();
  if (token && !isPublicRoute) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    });

    // Gestion des erreurs HTTP
    if (!response.ok) {
      // Ignorer la gestion spéciale 401 pour les routes publiques
      const isLoginRoute = endpoint === '/login' || endpoint.startsWith('/login');
      
      if (response.status === 401 && !isLoginRoute) {
        // Token expiré ou invalide
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        window.dispatchEvent(new Event('logout'));
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      }
      
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || errorData.error || `Erreur ${response.status}: ${response.statusText}`);
    }

    // Réponse vide (204 No Content)
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    if (error.message.includes('fetch')) {
      throw new Error('Impossible de contacter le serveur. Vérifiez que le backend est démarré.');
    }
    throw error;
  }
}

// Méthodes HTTP simplifiées
export const api = {
  get: (endpoint) => request(endpoint, { method: 'GET' }),
  post: (endpoint, data, options = {}) => {
    // Si data est FormData, on ne stringify pas
    const isFormData = data instanceof FormData;
    return request(endpoint, {
      method: 'POST',
      body: isFormData ? data : JSON.stringify(data),
      ...options,
    });
  },
  put: (endpoint, data, options = {}) => {
    const isFormData = data instanceof FormData;
    return request(endpoint, {
      method: 'PUT',
      body: isFormData ? data : JSON.stringify(data),
      ...options,
    });
  },
  patch: (endpoint, data) => request(endpoint, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (endpoint) => request(endpoint, { method: 'DELETE' }),
};

export { API_BASE_URL };
