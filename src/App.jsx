import React from 'react';
import Form from './Form/Form';
import TabelaIMC from './TabelaIMC';

const App = () => {
  return (
    <section
      style={{
        textAlign: 'center',
        fontFamily: 'sans-serif',
        backgroundColor: '#FAFAFA',
        color: '#010101',
        padding: '1rem',
      }}
    >
      <h1>Calculadora IMC</h1>
      <Form />
      <TabelaIMC />
    </section>
  );
};

export default App;
