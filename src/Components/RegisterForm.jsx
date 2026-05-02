import React, { useState } from 'react';

function RegistrationForm() {
    // State'lar
    const [formData, setFormData] = useState({
        ism: '',
        email: '',
        parol: ''
    });
    
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

    // Input o'zgarishini boshqarish
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // Xatolarni tozalash
        setErrors({
            ...errors,
            [name]: ''
        });
    };

    // Formani tekshirish
    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.ism.trim()) {
            newErrors.ism = "Ism kiritilishi shart";
        }
        
        if (!formData.email.trim()) {
            newErrors.email = "Email kiritilishi shart";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email noto'g'ri formatda";
        }
        
        if (!formData.parol.trim()) {
            newErrors.parol = "Parol kiritilishi shart";
        } else if (formData.parol.length < 6) {
            newErrors.parol = "Parol kamida 6 belgidan iborat bo'lishi kerak";
        }
        
        return newErrors;
    };

    // Formani yuborish
    const handleSubmit = (e) => {
        e.preventDefault(); // Sahifa yangilanmasligi uchun
        
        // Tekshirish
        const newErrors = validateForm();
        
        if (Object.keys(newErrors).length === 0) {
            // Muvaffaqiyatli ro'yxatdan o'tish
            setSuccessMessage("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
            
            // Formani tozalash
            setFormData({
                ism: '',
                email: '',
                parol: ''
            });
            
            // 3 sekunddan keyin xabarni tozalash
            setTimeout(() => {
                setSuccessMessage('');
            }, 3000);
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div>
            <h2>Ro'yxatdan o'tish</h2>
            
            {successMessage && (
                <div>
                    {successMessage}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
           
                <div>
                    <label htmlFor="ism">Ism:</label>
                    <input
                        type="text"
                        id="ism"
                        name="ism"
                        value={formData.ism}
                        onChange={handleChange}
                        placeholder="Ismingizni kiriting"
                    />
                    {errors.ism && (
                        <div>{errors.ism}</div>
                    )}
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Emailingizni kiriting"
                    />
                    {errors.email && (
                        <div>{errors.email}</div>
                    )}
                </div>

            
                <div>
                    <label htmlFor="parol">Parol:</label>
                    <input
                        type="password"
                        id="parol"
                        name="parol"
                        value={formData.parol}
                        onChange={handleChange}
                        placeholder="Parolingizni kiriting"
                    />
                    {errors.parol && (
                        <div>{errors.parol}</div>
                    )}
                </div>

                <button type="submit">
                    Ro'yxatdan o'tish
                </button>
            </form>
        </div>
    );
}

export default RegistrationForm;