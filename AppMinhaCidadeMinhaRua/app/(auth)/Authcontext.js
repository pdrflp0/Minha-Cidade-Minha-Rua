// context/AuthContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../firebaseConfig'; // Ajuste o caminho
import { onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Guarda o usuário logado (ou null)
    const [loading, setLoading] = useState(true); // Estado inicial de carregamento

    useEffect(() => {
        // O Firebase nos avisa sempre que o estado de auth muda!
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false); // Marca que a verificação inicial terminou
        });

        // Limpa o listener quando o componente desmontar
        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook customizado para facilitar o uso
export const useAuth = () => {
    return useContext(AuthContext);
};