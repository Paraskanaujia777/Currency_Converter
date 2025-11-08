import axios from "axios";

const api = axios.create({
    baseURL: "https://v6.exchangerate-api.com/v6/850a9431f1f9751584c2e084"
})


export const currencyConverter = (fromCurrency ,toCurrency ,amount)=>{

   return  api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`)

}






