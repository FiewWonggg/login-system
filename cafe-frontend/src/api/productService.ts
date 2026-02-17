// 💡 กำหนด Type พื้นฐานสำหรับ Product
export interface IProduct {
    _id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    stock: number;
    image: string; // URL รูปภาพ
    rating: number; // คะแนนเฉลี่ย
    numReviews: number; // จำนวนรีวิว
    description: string;
}

// 📦 ข้อมูลสินค้าจำลอง
const mockProducts: IProduct[] = [
    { 
        _id: 'p01', 
        name: 'Arabica Signature Roast', 
        brand: 'CoffeeKing',
        category: 'Coffee Beans',
        price: 350.00, 
        stock: 50,
        image: '/images/coffee1.jpg',
        rating: 4.5, 
        numReviews: 12, 
        description: 'เมล็ดอาราบิก้าคั่วกลาง ให้กลิ่นถั่วและช็อกโกแลต'
    },
    { 
        _id: 'p02', 
        name: 'Espresso Dark Blend', 
        brand: 'GrindPro',
        category: 'Coffee Beans',
        price: 420.00, 
        stock: 10,
        image: '/images/coffee2.jpg',
        rating: 4.8, 
        numReviews: 25, 
        description: 'คั่วเข้มพิเศษ เหมาะสำหรับทำเอสเปรสโซ่โดยเฉพาะ'
    },
    { 
        _id: 'p03', 
        name: 'Ceramic Pour Over Dripper', 
        brand: 'DripStyle',
        category: 'Equipment',
        price: 750.00, 
        stock: 30,
        image: '/images/dripper.jpg',
        rating: 4.2, 
        numReviews: 8, 
        description: 'ดริปเปอร์เซรามิกคุณภาพสูง สำหรับการชงแบบ Pour Over'
    }
];

// ✅ ดึงสินค้าทั้งหมด (Mockup Function)
export const getProducts = async (): Promise<IProduct[]> => {
    try {
        // 💡 จำลองการดีเลย์ของ API เพื่อให้เห็น Loading State
        await new Promise(resolve => setTimeout(resolve, 800)); 
        
        // 💡 คืนค่า Array ของ Mock Data เสมอ (แก้ไขปัญหา .map is not a function)
        return mockProducts;

    } catch (error) {
        // 💡 ใน Mock Service เราสามารถโยน Error เพื่อทดสอบ Error State ได้ 
        // console.error('Error fetching products:', error);
        throw error;
    }
};