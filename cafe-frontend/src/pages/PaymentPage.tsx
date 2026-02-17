import { useState } from "react";

export default function PaymentPage() {
    const [method, setMethod] = useState("BANK");
    const [slip, setSlip] = useState<File | null>(null);
    const [slipUrl, setSlipUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // 🧾 สมมติ orderId (ให้เปลี่ยนเป็น id จริงจากฐานข้อมูลของคุณ)
    const orderId = "671d7bbf5c4e8f0d38a7b123";

    const handlePay = async () => {
        try {
            if (method === "CARD") {
                alert("💳 ชำระผ่านบัตรสำเร็จ!");
                return;
            }

            if (!slip) {
                alert("⚠️ กรุณาอัปโหลดสลิปก่อนชำระเงิน");
                return;
            }

            setLoading(true);

            const formData = new FormData();
            formData.append("slip", slip);

            const res = await fetch(
                `http://localhost:5000/api/payments/upload/${orderId}`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await res.json();

            if (res.ok) {
                setSlipUrl(`http://localhost:5000${data.fileUrl}`);
                alert("✅ อัปโหลดและบันทึกการชำระเงินสำเร็จ!");
            } else {
                alert(data.error || "❌ การอัปโหลดล้มเหลว");
            }
        } catch (err) {
            console.error(err);
            alert("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-2xl mt-10 text-center">
            <h1 className="text-2xl font-bold text-green-600 mb-4">
                เลือกช่องทางการชำระเงิน
            </h1>

            <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="border rounded-lg p-2 w-full mb-4"
            >
                <option value="BANK">🏦 โอนผ่านธนาคาร</option>
                <option value="PROMPTPAY">💰 PromptPay</option>
                <option value="CARD">💳 บัตรเครดิต / เดบิต</option>
            </select>

            {method !== "CARD" && (
                <div className="mb-4">
                    <label className="block mb-2 text-gray-700">
                        อัปโหลดสลิปการโอน
                    </label>
                    <input
                        type="file"
                        onChange={(e) => setSlip(e.target.files?.[0] || null)}
                        className="block w-full text-sm text-gray-500"
                    />
                </div>
            )}

            <button
                onClick={handlePay}
                disabled={loading}
                className={`${loading ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
                    } text-white px-6 py-2 rounded-lg w-full`}
            >
                {loading ? "กำลังอัปโหลด..." : "ชำระเงิน"}
            </button>

            {/* แสดงภาพสลิปหลังอัปโหลดสำเร็จ */}
            {slipUrl && (
                <div className="mt-6">
                    <p className="text-gray-600">✅ สลิปของคุณ:</p>
                    <img
                        src={slipUrl}
                        alt="Payment Slip"
                        className="mt-2 mx-auto max-h-80 border rounded-lg shadow-md"
                    />
                </div>
            )}
        </div>
    );
}
