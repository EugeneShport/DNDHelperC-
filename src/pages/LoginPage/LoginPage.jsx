import React from "react";
import { loginUser } from "../../services/api";
import { useState } from "react";
import FormField from "../../components/FormField/FormField";
import Button from "../../components/Button/Button";
import { Link } from "react-router-dom"; 

const LoginPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Введите Имя'
    }

    if (!formData.password) {
      newErrors.password = 'ВВедите пароль'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true);

    try {
      const response = await loginUser(formData);
      setSubmitStatus('success');
      setSubmitMessage('Добро пожаловать!');
      console.log("Успешная регистрация", response);

      setFormData({
        name: "",
        password: "",
      });
      setErrors({})

    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage(error.message || 'Произошла ошибка при авторизации');
      console.error('Ошибка авторизации:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Вход</legend>
          <FormField
            label="Имя"
            type="text"
            name="name"
            onChange={handleChange}
            required={true}
            placeholder="Пожиратель гоблинов"
            value={formData.name}
          />

          <FormField
            label="Пароль"
            type="password"
            name="password"
            onChange={handleChange}
            required={true}
            placeholder="******"
            value={formData.password}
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
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Вход...' : 'Войти'}</Button>
      </form>
      <Link to="/register">Регистрация</Link>
    </div>
  );
};

export default LoginPage;
