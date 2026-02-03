import React from 'react';
const FormField = (props) =>{
    const { 
    label, 
    type = 'text', 
    name, 
    value, 
    onChange, 
    placeholder, 
    required = false,
    error 
  } = props;
  return(
    <div>
      <label htmlFor={name}>
        {label}
      </label>
      
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
      
      {error && <div>{error}</div>}
    </div>
  )
}
export default FormField