import React from 'react';
import Input from './input';

const Form = () => {
  const [altura, setAltura] = React.useState();
  const [peso, setPeso] = React.useState();

  const imc = altura && peso ? (peso / (altura * altura)).toFixed(2) : null;

  const getClassificacao = (imc) => {
    if (imc === null) return '';
    if (imc < 18.5) return 'Abaixo do peso normal';
    if (imc >= 18.5 && imc < 25) return 'Peso normal';
    if (imc >= 25 && imc < 30) return 'Excesso de peso';
    if (imc >= 30 && imc < 35) return 'Obesidade classe I';
    if (imc >= 35 && imc < 40) return 'Obesidade classe II';
    return 'Obesidade classe III';
  };

  const classificacao = getClassificacao(imc);

  return (
    <form>
      <Input
        id="altura"
        label="altura"
        required
        onChange={({ target }) => setAltura(target.value)}
      />
      <Input
        id="peso"
        label="peso"
        required
        onChange={({ target }) => setPeso(target.value)}
      />
      <p>Seu IMC é: {imc}</p>
      <p>Classificação: {classificacao}</p>
    </form>
  );
};

export default Form;
