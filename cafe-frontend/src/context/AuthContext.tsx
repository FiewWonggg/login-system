import React, { createContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';

// 1. กำหนด Types
interface UserInfo {
    _id: string;
    name: string;
    email: string;
    isAdmin: boolean;
    token: string;
}

interface AuthState {
    userInfo: UserInfo | null;
}

type AuthAction = 
    | { type: 'USER_LOGIN', payload: UserInfo }
    | { type: 'USER_LOGOUT' };

// 2. กำหนด Initial State
const initialState: AuthState = {
    userInfo: null,
};

// 3. Reducer Function (สำหรับจัดการการเปลี่ยนแปลงสถานะ)
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
    switch (action.type) {
        case 'USER_LOGIN':
            // เก็บข้อมูลใน Local Storage เมื่อ Login
            localStorage.setItem('userInfo', JSON.stringify(action.payload));
            return { userInfo: action.payload };
        case 'USER_LOGOUT':
            // ลบข้อมูลจาก Local Storage เมื่อ Logout
            localStorage.removeItem('userInfo');
            return { userInfo: null };
        default:
            return state;
    }
};

// 4. สร้าง Context
export const AuthContext = createContext<{
    state: AuthState;
    dispatch: React.Dispatch<AuthAction>;
}>({ state: initialState, dispatch: () => null });

// 5. Provider Component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // ตรวจสอบ Local Storage เมื่อโหลดแอปครั้งแรก
    useEffect(() => {
        const storedUserInfo = localStorage.getItem('userInfo');
        if (storedUserInfo) {
            dispatch({ type: 'USER_LOGIN', payload: JSON.parse(storedUserInfo) });
        }
    }, []);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
};