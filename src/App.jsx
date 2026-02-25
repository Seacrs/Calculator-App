import { clsx } from 'clsx'
import { useState } from 'react'

export default function App(){
  const [current, setCurrent] = useState("0");
  const [prev, setPrev] = useState(null);
  const [operator, setOperator] = useState(null);
  const [isSecondNumber, setIsSecondNumber ]= useState(false);
  const [lastOperand, setLastOperand] = useState(null);


  const buttons =['AC', '+/-', '%', '÷', '7', '8', '9','×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='];

  function calculate(operator, prev, current){
    let a = Number(prev);
    let b = Number(current);

    if(operator === '+') return String(a + b);
    if(operator === '-') return String(a - b);
    if(operator === '×') return String(a * b);
    if(operator === '÷'){
      if(b === 0) return "Error"
      return String(a / b);
      }
    }

  function select(selection){
    if(selection === 'AC'){
      setCurrent("0");
      setPrev(null);
      setOperator(null);
      setIsSecondNumber(false);
    }

    if(/[0-9.]/.test(selection)){
      if(isSecondNumber){
        setCurrent(selection);
        setIsSecondNumber(false);
        setLastOperand(null);
      }
      else if(selection === "."){
        if(current.includes(".")) return;
        else setCurrent(`${current}.`);
      }
      else if (current === "0") setCurrent(selection);
      else setCurrent(curr => curr + selection);
    }

    if(['÷', '×', '-', '+'].includes(selection)){
      if(!operator){
        setOperator(selection);
        setPrev(current);
        setIsSecondNumber(true);
      }
      else if(isSecondNumber){
        setOperator(selection);
      }
      else if(operator){
        const result = calculate(operator, prev, current);
        setCurrent(result)
        setPrev(result);
        setOperator(selection);
        setIsSecondNumber(true);
      }
    }

    if(selection === '=' ){
      if(operator === null && lastOperand === null) return;

      if(lastOperand && operator !== null && isSecondNumber){
        const result = calculate(operator, lastOperand, current);
        setCurrent(result);
        setPrev(result);
        return;
      }

      if(operator === null || prev === null) return;

      const result = calculate(operator, prev, current);
      setCurrent(result);
      setPrev(result);
      setLastOperand(current);
      setIsSecondNumber(true);
    }

    if(selection === '%'){
      if(current === "0") return;
      else{
        if(operator === '+' || operator === '-'){
          let result = (Number(prev) * Number(current)) / 100;
          setCurrent(result);
        }
        else{
          let result = Number(current) / 100;
          setCurrent(result)
        }
      }
    }

    if(selection === '+/-'){
      if(current === "0") return;
      let result = !current.includes('-') ? `-${current}`: `${current.slice(1)}`
      setCurrent(result);
      setPrev(result);
    }
  }

  const buttonElements = buttons.map((button, index)=>{
    const isOperator  = ['÷', '×', '-', '+', '='].includes(button);
    const isZero = button === '0';
    const className = clsx('btn', {
      operator: isOperator,
      zero: isZero
    })
    return (<button key={index} onClick={()=> select(button)} className={className}>{button}</button>)
  })

  return (
    <main>
      <div>
        <input type="text" name="calc-input" value={current} />
      </div>
      <div className="container">
        {buttonElements}
      </div>
    </main>
  )
}