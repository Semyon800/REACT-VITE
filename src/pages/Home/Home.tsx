import { useState } from 'react';
import './Home.scss';

const Home = () => {
    
    const [n, setN] = useState ('');
    const [k, setK] = useState ('');
    const [otvet2, setOtvet2] = useState ('')
    const [vvod, setVvod] = useState('');
    const [otvet, setOtvet] = useState('');
    const factorial = (n: number) => {
        let result = 1
        for(let i = 1; i <= n; i++){
            result *= i;
        }
        return result;
    }

    const perebor = () => {
        let res =   factorial(+n) / (factorial(+k) * factorial(+n-Number(k)));
        return res.toString();
    }

    return <div className="home-page">
        <div className="container">
            <button className = "butonchik" onClick={() => setOtvet(factorial(+vvod).toString())}>Кнопппппка</button>
            <input type="text" onChange={(event)=>setVvod(event.target.value)}/>
            = {otvet}
            <div><button></button>
                <button className = "butonchik" onClick={() => setOtvet2(perebor())}>Кнопппочка</button>
                <input type="text" onChange={(event)=>setN(event.target.value)}/>
                <input type="text" onChange={(event)=>setK(event.target.value)}/>
                = {otvet2}
            </div>
        </div>
    </div>

    
};


export default Home;