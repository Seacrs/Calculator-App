import { clsx } from 'clsx'
import { useState } from 'react'

export default function App(){
  const [current, setCurrent] = useState("0");
  const [prev, setPrev] = useState(null);
  const [operator, setOperator] = useState(null);
  const [isSecondNumber, setIsSecondNumber ]= useState(false);

  const buttons =['AC', '+/-', '%', '÷', '7', '8', '9','×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '=']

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
      }
      else if (current === "0") setCurrent(selection);
      else if(current === "."){
        if(selection === ".") return;
        setCurrent(`${curr}.`);
      }
      else setCurrent(curr => curr + selection);
    }

    if(['÷', '×', '-', '+', '='].includes(selection)){
      setOperator(selection)
      setPrev(current);
      setIsSecondNumber(true)
    }

    if(selection === '=' ){
      if(operator === '+'){
        setCurrent(value => Number(value) + Number(prev));
      }
      else if(operator === '-'){
        setCurrent(value => Number(prev) - Number(value));
      }
      else if(operator === '×'){
        setCurrent(value => Number(prev) * Number(value));
      }
      else if(operator === '÷'){
        setCurrent(value => Number(prev) / Number(value))
      }
      setIsSecondNumber(true);
      setOperator(null);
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