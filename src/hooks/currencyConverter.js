import {useEffect,useState} from 'react'
let useCurrencyConverterFunc = (currency)=>{
    const[data,setData] = useState(null);
    useEffect(()=>{
        let url = `https://v6.exchangerate-api.com/v6/2697865a774958c403af6a2d/latest/${currency}` ;
        let promise = fetch(url);
        promise.then((response)=>{
            return response.json();
        }).then((response)=>{
            setData(response.conversion_rates);
            
        })
    },[currency])
    return data;

}
export default useCurrencyConverterFunc;