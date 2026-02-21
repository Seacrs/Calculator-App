import { clsx } from 'clsx'
import { useState } from 'react'

export default function App(){
  const [input, setInput] = useState(0);
  const buttons =['AC', '+/-', '%', '÷', '7', '8', '9','×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '=']

  function select(selection){
    setInput(prev =>{
      if(selection === 'AC'){
        prev = 0
        return prev
      }
      if(typeof Number(selection )=== 'number'){
        if(prev === 0){
          prev = selection
          return prev
        }
        else return prev+=selection
      }
      else return prev
    })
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
        <input type="text" name="calc-input" value={input} />
      </div>
      <div className="container">
        {buttonElements}
      </div>
    </main>
  )
}