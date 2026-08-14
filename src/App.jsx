import useCurrencyConverterFunc from "./hooks/currencyConverter"
import InputBox from './component/InputBox'
import {useState,useEffect} from 'react'
function App() {
  const[from,setFrom] = useState("USD");
  const[fromAmount,setFromAmount] = useState("");
  const[toAmount,setToAmount] = useState("");
  const[to,setTo] = useState("USD");
  const[calculateAfterSwap,setCalculateAfterSwap] = useState(false);
  let conversionRateKeys = [];
  let conversionRateObj = useCurrencyConverterFunc(from);
  if(conversionRateObj !== null){
     conversionRateKeys = Object.keys(conversionRateObj);
  }
  function calculate(){
    if(fromAmount != null){
      let result = conversionRateObj[to] * fromAmount;
      setToAmount(result);
    } 
  }
  function swap(){
    let temp;
    temp = from;
    setFrom(to);
    setTo(temp);
    setCalculateAfterSwap(true);
  }
  useEffect(()=>{
    if(calculateAfterSwap == true){
        calculate();
        setCalculateAfterSwap(false);
    }
  },[conversionRateObj]);
  
  return (
    <>
    <div className="flex justify-center items-center h-screen bg-black">
        <div className="w-[32vw] p-4 relative bg-mauve-400 flex flex-col gap-2.5 rounded-xl py-10  ">
        <InputBox keys = {conversionRateKeys} setAmount = {setFromAmount} setDropDown = {setFrom} dropDownValue = {from}/>
        <button className="border-2 p-0.5 rounded-sm bg-gray-300 absolute top-[34%] left-[45%]" onClick = {swap}>Swap</button>
        <InputBox title = "To" isInputDisabled = {true} keys = {conversionRateKeys} setDropDown={setTo} value = {toAmount} dropDownValue = {to}/>
        <button className="border-2 p-1.5 rounded-md bg-gray-300 border-black text-black" onClick={calculate}>Convert {from} to {to}</button>
      </div>
    </div>
    </>
  )
}

export default App
 
