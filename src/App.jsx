
import { useState } from 'react'
import './App.css'
import { currencyConverter } from './api/postApi';

function App() {

  const [amount ,setAmount] = useState("1");
  const [fromCurrency ,setFromCurrency] = useState("USD");
  const [toCurrency ,setToCurrency] = useState("INR");
  const [convertedAmount ,setConvertedAmount] = useState(null);
  const [loading , setLoading] = useState(false);
  const [error , setError] = useState(null);

  const handleConvertCurrency = async()=>{
    setLoading(true);
    setError(null);
  
    try {

      const res = await currencyConverter(fromCurrency ,toCurrency ,amount);
      const {conversion_result} = await res.data;
      
      setLoading(false);
      setConvertedAmount(conversion_result);
      // console.log(data);

      
    } catch (e) {
      setError("error while fetching the rate")
      console.error(e);
      
    }
     finally {
     setLoading(false);
  }
    
  }

  

  return (
    <>
      <section className='currency-converter'>
        <div className='currency-div'>
          <h1>Currency Converter</h1>

          <div>
            <label htmlFor="currency_amount">
              Amount:
              <input type="number" id="currency_amount" value={amount} onChange={(e)=> setAmount(e.target.value)}/>
            </label>
          </div>

          <div className='currency-selector'>
            <div>
              <label htmlFor="">
                From:
                <select name="" id="" value={fromCurrency} onChange ={(e)=>{setFromCurrency(e.target.value)}}>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="INR">INR</option>
                  <option value="GBP">GBP</option>
                  <option value="AUD">AUD</option>
                </select>
              </label>
            </div>    
            <div>
              <label htmlFor="">
                To:
                <select name="" id="" value={toCurrency} onChange ={(e)=>{setToCurrency(e.target.value)}} >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="INR">INR</option>
                  <option value="GBP">GBP</option>
                  <option value="AUD">AUD</option>
                </select>
              </label>
            </div>

          </div>

          <button disabled={loading || amount <=0} onClick={handleConvertCurrency}>
            {loading ? "Converting.." : "Convert"}
          </button>

        
         <hr />

        
          {convertedAmount !== null && 
          (<div>
            <h2>
              {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
            </h2>
          </div>)
          }
          {error && <p>{error}</p>}

         </div>

          

      </section>
    </>
  )
}

export default App
