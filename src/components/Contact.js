import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newErrors = { ...errors };

    // Restrict name and surname to letters only (no numbers/symbols)
    if (name === "name" || name === "surname") {
      const onlyLetters = value.replace(/[^A-Za-z]/g, ""); 
      setFormData({
        ...formData,
        [name]: onlyLetters,
      });

      // ✅ Check if first letter is lowercase
      if (onlyLetters && /^[a-z]/.test(onlyLetters)) {
        newErrors[name] = `${name.charAt(0).toUpperCase() + name.slice(1)} must start with a capital letter`;
      } else {
        delete newErrors[name];
      }

      setErrors(newErrors);
      return;
    }

    // Special handling for message field to restrict to 3 words
    if (name === 'message') {
      const words = value.trim().split(/\s+/);
      if (words.length > 3 && value.length > formData.message.length) {
        return; 
      }
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateForm = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^\S+@\S+\.\S+$/;
    
    // Name validation
    if (!formData.name) {
      newErrors.name = 'Name is required';
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = 'Name should contain only letters';
    } else if (/^[a-z]/.test(formData.name)) {
      newErrors.name = 'Name must start with a capital letter';
    }
    
    // Surname validation
    if (!formData.surname) {
      newErrors.surname = 'Surname is required';
    } else if (!nameRegex.test(formData.surname)) {
      newErrors.surname = 'Surname should contain only letters';
    } else if (/^[a-z]/.test(formData.surname)) {
      newErrors.surname = 'Surname must start with a capital letter';
    }
    
    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Message validation
    if (!formData.message) {
      newErrors.message = 'Message is required';
    } else if (formData.message.split(/\s+/).length > 3) {
      newErrors.message = 'Message should not exceed 3 words';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length === 0) {
      console.log('Form submitted:', formData);
      setSubmitted(true);
      setFormData({ name: '', surname: '', email: '', message: '' });
      setErrors({});
      
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } else {
      setErrors(formErrors);
    }
  };

  const wordCount = formData.message.trim() === '' ? 0 : formData.message.trim().split(/\s+/).length;

  return (
    <div className="contact-container">
      <h1>Contact Me</h1>
      
      {submitted && (
        <div className="success-message">
          Thank you for your message! I'll get back to you soon.
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="surname">Surname</label>
          <input
            type="text"
            id="surname"
            name="surname"
            value={formData.surname}
            onChange={handleChange}
            className={errors.surname ? 'error' : ''}
          />
          {errors.surname && <span className="error-text">{errors.surname}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Message (max 3 words)</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className={errors.message ? 'error' : ''}
          ></textarea>
          <div className="word-counter">
            Words: {wordCount}/3
            {wordCount > 3 && <span className="error-text"> - Maximum 3 words allowed!</span>}
          </div>
          {errors.message && <span className="error-text">{errors.message}</span>}
        </div>
        
        <button 
          type="submit" 
          className="submit-btn"
          disabled={wordCount > 3} 
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
