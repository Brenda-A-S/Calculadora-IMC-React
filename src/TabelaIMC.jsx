import React from 'react';

const TabelaIMC = () => {
  const classificacoes = [
    { faixa: 'Menor que 18,5', classificacao: 'Abaixo do peso normal' },
    { faixa: '18,5 - 24,9', classificacao: 'Peso normal' },
    { faixa: '25,0 - 29,9', classificacao: 'Excesso de peso' },
    { faixa: '30,0 - 34,9', classificacao: 'Obesidade classe I' },
    { faixa: '35,0 - 39,9', classificacao: 'Obesidade classe II' },
    { faixa: 'Maior ou igual a 40,0', classificacao: 'Obesidade classe III' },
  ];

  return (
    <div style={{ marginTop: '20px' }}>
      <table
        style={{
          borderCollapse: 'collapse',
          width: '100%',
          maxWidth: '500px',
          margin: '0 auto',
          textAlign: 'center',
          border: '1px solid #ccc',
        }}
      >
        <thead style={{ backgroundColor: '#f5f5f5' }}>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '10px' }}>IMC</th>
            <th style={{ border: '1px solid #ccc', padding: '10px' }}>
              Classificação
            </th>
          </tr>
        </thead>
        <tbody>
          {classificacoes.map((item, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid #ccc', padding: '10px' }}>
                {item.faixa}
              </td>
              <td style={{ border: '1px solid #ccc', padding: '10px' }}>
                {item.classificacao}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaIMC;
