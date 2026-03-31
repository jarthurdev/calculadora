import { Container, Content, Row } from './styles.js';
import Input from './components/Input';
import Button from './components/Button';
import { useState } from 'react';



const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');

  const [firstNumber, setFirstNumber] = useState('0');

  const [operation, setOperation] = useState('');

  const handleClear = () => {
    setCurrentNumber('0');
    setOperation('');
  }

  const handleAddNumber = (number) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`);
  };

  const handleSumNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setOperation('+');
      setCurrentNumber('0');
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setFirstNumber('0');
      setOperation('');
    }
  };

  const handleRemNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setOperation('-');
      setCurrentNumber('0');
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setFirstNumber('0');
      setOperation('');
    }
  };

  const handleEquals = () => {
    if (firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      switch (operation) {
        case '+':
          const sum = Number(firstNumber) + Number(currentNumber);
          setCurrentNumber(String(sum));
          setFirstNumber('0');
          setOperation('');
          break;
        case '-':
          const rem = Number(firstNumber) - Number(currentNumber);
          setCurrentNumber(String(rem));
          setFirstNumber('0');
          setOperation('');
          break;
        default:
          break;
      }
    } 
  };

  return (
    <Container>
      <Content>
          <Input value={currentNumber}/>
            <Row>
              <Button label="C" onClick={handleClear}/>
              <Button label="=" onClick={handleEquals}/>
              <Button label="0" onClick={() => handleAddNumber('0')}/>
              <Button label="*" onClick={() => handleAddNumber('*')}/>
          </Row>
          <Row>
              <Button label="7" onClick={() => handleAddNumber('7')}/>
              <Button label="8" onClick={() => handleAddNumber('8')}/>
              <Button label="9" onClick={() => handleAddNumber('9')}/>
              <Button label="+" onClick={handleSumNumbers}/>
          </Row>
          <Row>
              <Button label="4" onClick={() => handleAddNumber('4')}/>
              <Button label="5" onClick={() => handleAddNumber('5')}/>
              <Button label="6" onClick={() => handleAddNumber('6')}/>
              <Button label="-" onClick={handleRemNumbers}/>
          </Row>
                    <Row>
              <Button label="1" onClick={() => handleAddNumber('1')}/>
              <Button label="2" onClick={() => handleAddNumber('2')}/>
              <Button label="3" onClick={() => handleAddNumber('3')}/>
              <Button label="/" onClick={() => handleAddNumber('/')}/>
          </Row>
      </Content>
    </Container>
  );
}

export default App;
