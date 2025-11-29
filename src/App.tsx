import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState<string>('0');
  const [primerNumero, setPrimerNumero] = useState<string>('');
  const [operacion, setOperacion] = useState<string>('');

  const clickNumero = (numero: string) => {
    if (display === '0') {
      setDisplay(numero);
    } else {
      setDisplay(display + numero);
    }
  };

  const clickOperacion = (op: string) => {
    setPrimerNumero(display);
    setOperacion(op);
    setDisplay('0');
  };

  const calcular = () => {
    const num1 = parseFloat(primerNumero);
    const num2 = parseFloat(display);
    let resultado = 0;

    if (operacion === '+') {
      resultado = num1 + num2;
    } else if (operacion === '-') {
      resultado = num1 - num2;
    } else if (operacion === '*') {
      resultado = num1 * num2;
    } else if (operacion === '/') {
      if (num2 === 0) {
        setDisplay('Error: No dividir por 0');
        return;
      }
      resultado = num1 / num2;
    }

    setDisplay(String(resultado));
    setPrimerNumero('');
    setOperacion('');
  };

  const limpiar = () => {
    setDisplay('0');
    setPrimerNumero('');
    setOperacion('');
  };

  return (
    <div className="calculadora">
      <h1>Calculadora</h1>
      
      <div className="pantalla">
        {display}
      </div>

      <div className="botones">
        <button onClick={() => clickNumero('7')}>7</button>
        <button onClick={() => clickNumero('8')}>8</button>
        <button onClick={() => clickNumero('9')}>9</button>
        <button onClick={() => clickOperacion('/')} className="operacion">/</button>

        <button onClick={() => clickNumero('4')}>4</button>
        <button onClick={() => clickNumero('5')}>5</button>
        <button onClick={() => clickNumero('6')}>6</button>
        <button onClick={() => clickOperacion('*')} className="operacion">*</button>

        <button onClick={() => clickNumero('1')}>1</button>
        <button onClick={() => clickNumero('2')}>2</button>
        <button onClick={() => clickNumero('3')}>3</button>
        <button onClick={() => clickOperacion('-')} className="operacion">-</button>

        <button onClick={() => clickNumero('0')}>0</button>
        <button onClick={limpiar} className="limpiar">C</button>
        <button onClick={calcular} className="igual">=</button>
        <button onClick={() => clickOperacion('+')} className="operacion">+</button>
      </div>
    </div>
  );
}

export default App;