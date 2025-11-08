import React from 'react';

const Input = ({ label, id, ...props }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '6ch 100px',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <label
        style={{
          textTransform: 'capitalize',
          padding: '1rem',
        }}
        htmlFor={label}
      >
        {label}
      </label>
      <input
        style={{
          margin: '1rem',
          textAlign: 'center',
          border: '1px solid #ccc',
          padding: '.25rem',
        }}
        id={id}
        type="number"
        {...props}
      />
    </div>
  );
};

export default Input;
