import "./Home.css";
// import { useContext } from "react";
// import { CounterContext } from "../context/CounterContext";
import ChangeCounter from "../components/ChangeCounter";
// 4 - refatorando com hook
import { useCounterContext } from "../hooks/useCounterContext";
import { useTitleColorContext } from "../hooks/useTitleColorContext";

const Home = () => {
    // 2 - criar provider
    // const { counter } = useContext(CounterContext);
    const { counter } = useCounterContext();

    // 5 - contexto mais complexo
    const { color } = useTitleColorContext();

    return (
        <>
            <h1 style={{ color: color }}>Home</h1>
            <p>Valor contador: {counter}</p>
            {/* 3 - alterar o valor do contexto */}
            <ChangeCounter />
        </>
    );
};

export default Home;