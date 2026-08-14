function InputBox({title = "From",isInputDisabled = false,keys=[],setDropDown,setAmount,value,dropDownValue}){
    return(
        <>
        <div className=" w-[30vw] h-20 rounded-xl border-1 p-2 flex flex-col justify-between">
            <div className="flex justify-between text-gray-700 font-medium">
                <h1>{title}</h1>
                <h1>Currency Type</h1>
            </div>
            <div className="flex justify-between text-gray-700 font-medium">
                <input type="number" disabled = {isInputDisabled} name="amount" className="bg-gray-300 rounded-md pl-2 w-30" value={value} onChange={(event)=>{setAmount(event.target.value)}}/>
                <select className="bg-gray-300 rounded-md" onChange={(event)=>{setDropDown(event.target.value)}} value={dropDownValue}>
                    {keys.map((value)=>{
                        return <option className="h-20" key={value} value={value} >
                                    {value}
                                </option>
                    })}
                </select>
            </div>    
        </div>
        </>
    )
}

export default InputBox;