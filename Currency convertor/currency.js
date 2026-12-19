import readline from 'readline';
import axios from 'axios';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const URL = 'https://open.er-api.com/v6/latest';

async function currencyConverter ( from , to , amount) {
    try{
        const res = await axios.get(`${URL}/${from}`);
        const rates = res.data.rates;
        if(!rates[to.toUpperCase()]){
            console.log(`Currency Code ${to} not Found`);
        }
        const converted = amount * rates[to.toUpperCase()];
         console.log(`${amount} ${from.toUpperCase()} = ${converted.toFixed(2)} ${to.toUpperCase()}`);

    }catch (err){
        console.log("Error fetching exchange rates:", err);
    }

};

rl.question("Enter Target Currency(eg:USD):" , (from) => {
    rl.question("Enter Base Currency(eg:INR):", (to)=> {
        rl.question("Enter Amount to be converted:", (amount)=>{
            currencyConverter(from,to,parseFloat(amount));
        });
    });
});