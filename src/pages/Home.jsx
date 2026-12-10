import "./Home.css";
// import { useContext } from "react";
// import { CounterContext } from "../context/CounterContext";
import ChangeCounter from "../components/ChangeCounter";
// 4 - refatorando com hook
import { useCounterContext } from "../hooks/useCounterContext";

const Home = () => {
    // 2 - criar provider
    // const { counter } = useContext(CounterContext);
    const { counter } = useCounterContext();

    return (
        <>
            <h1>Home</h1>
            <p>Valor contador: {counter}</p>
            {/* 3 - alterar o valor do contexto */}
            <ChangeCounter />
        </>
    );
};

export default Home;