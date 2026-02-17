// ไฟล์: src/context/CartContext.tsx

import React, { createContext, useReducer } from 'react';
import type { ReactNode } from 'react';

// 1. กำหนด Types สำหรับ Item ในตะกร้า
export interface ICartItem {
    product: string; // Product ID
    name: string;
    image: string;
    price: number;
    stock: number;
    quantity: number; // จำนวนที่ลูกค้าเลือก
}

// 2. กำหนด Types สำหรับ Cart State
interface CartState {
    cartItems: ICartItem[];
    shippingAddress: { address: string; city: string; postalCode: string; country: string } | null;
    paymentMethod: string | null;
}

// 3. กำหนด Actions
type CartAction = 
    | { type: 'CART_ADD_ITEM', payload: ICartItem }
    | { type: 'CART_REMOVE_ITEM', payload: string } // payload คือ Product ID
    | { type: 'CART_SAVE_SHIPPING_ADDRESS', payload: CartState['shippingAddress'] }
    | { type: 'CART_SAVE_PAYMENT_METHOD', payload: string }
    | { type: 'CART_CLEAR_ITEMS' }; // สำหรับหลัง Checkout

// 4. Initial State (ดึงจาก Local Storage)
const storedCart = localStorage.getItem('cart');
const storedShipping = localStorage.getItem('shippingAddress');
const storedPayment = localStorage.getItem('paymentMethod');

const initialState: CartState = {
    cartItems: storedCart ? JSON.parse(storedCart) : [],
    shippingAddress: storedShipping ? JSON.parse(storedShipping) : null,
    paymentMethod: storedPayment ? JSON.parse(storedPayment) : null,
};


// 5. Reducer Function
const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        
        case 'CART_ADD_ITEM': {
            const newItem = action.payload;
            const existItem = state.cartItems.find(item => item.product === newItem.product);

            let newCartItems: ICartItem[];

            if (existItem) {
                // ถ้ามีสินค้าอยู่แล้ว: อัปเดต quantity
                newCartItems = state.cartItems.map(item =>
                    item.product === existItem.product 
                        ? { ...existItem, quantity: newItem.quantity }
                        : item
                );
            } else {
                // ถ้าเป็นสินค้าใหม่: เพิ่มเข้าตะกร้า
                newCartItems = [...state.cartItems, newItem];
            }
            
            // บันทึก Local Storage
            localStorage.setItem('cart', JSON.stringify(newCartItems));
            return { ...state, cartItems: newCartItems };
        }

        case 'CART_REMOVE_ITEM': {
            const newCartItems = state.cartItems.filter(item => item.product !== action.payload);
            
            // บันทึก Local Storage
            localStorage.setItem('cart', JSON.stringify(newCartItems));
            return { ...state, cartItems: newCartItems };
        }

        case 'CART_SAVE_SHIPPING_ADDRESS': {
            localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
            return { ...state, shippingAddress: action.payload };
        }

        case 'CART_SAVE_PAYMENT_METHOD': {
            localStorage.setItem('paymentMethod', JSON.stringify(action.payload));
            return { ...state, paymentMethod: action.payload };
        }
        
        case 'CART_CLEAR_ITEMS': {
            localStorage.removeItem('cart');
            return { ...state, cartItems: [] };
        }

        default:
            return state;
    }
};

// 6. สร้าง Context และ Provider
export const CartContext = createContext<{
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
}>({ state: initialState, dispatch: () => null });


export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
};