import { useState } from "react";
import React from 'react';
import { registerUser } from '../../services/api';
import FormField from "../../components/FormField/FormField";
import Button from "../../components/Button/Button";
import { Link } from "react-router-dom"; 

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }

  if (submitStatus) {
      setSubmitStatus(null);
      setSubmitMessage('');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Проверка имени
    if (!formData.name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Имя должно содержать минимум 3 символа';
    }
    
    // Проверка email
    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен для заполнения';
    } else if (!formData.email.includes('@') || !formData.email.includes('.')) {
      newErrors.email = 'Введите корректный email';
    }  
    
    // Проверка пароля
    if (!formData.password) {
      newErrors.password = 'Пароль обязателен для заполнения';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен содержать минимум 6 символов';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitStatus(null);
    setSubmitMessage('');

    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    // Начинаем отправку
    setIsSubmitting(true);
    
    try {
      // Отправляем данные на сервер
      const response = await registerUser(formData);
      
      // Успешная отправка
      setSubmitStatus('success');
      setSubmitMessage('Регистрация успешно завершена!');
      console.log('Ответ сервера:', response);
      
      // Очищаем форму
      setFormData({
        name: '',
        email: '',
        password: ''
      });

      setErrors({});
      
    } catch (error) {
      // Ошибка отправки
      setSubmitStatus('error');
      setSubmitMessage(error.message || 'Произошла ошибка при регистрации');
      console.error('Ошибка регистрации:', error);
      
      // Можно добавить обработку специфических ошибок
      if (error.message.includes('Email уже используется')) {
        setErrors({
          ...errors,
          email: 'Этот email уже зарегистрирован'
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Регистрация</legend>

          <FormField
            label="Имя"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required={true}
            error={errors.name}
          />

          <FormField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            required={true}
            error={errors.email}
          />

          <FormField
            label="Пароль"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required={true}
            error={errors.password}
          />
        </fieldset>

        {submitStatus && (
          <div style={{
            padding: '10px',
            margin: '10px 0',
            backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da',
            color: submitStatus === 'success' ? '#155724' : '#721c24',
            border: `1px solid ${submitStatus === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
            borderRadius: '4px'
          }}>
            {submitMessage}
          </div>
        )}

        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Отправка...' : 'Зарегистрироваться'}</Button>
      </form>
       <Link to="/login">Авторизироваться</Link>
    </div>
  );
};
export default RegistrationPage;
