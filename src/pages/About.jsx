import { useCounterContext } from "../hooks/useCounterContext";

const About = () => {
    const { counter } = useCounterContext();

    return (
        <>
            <h1>About</h1>
            <p>Valor contador: {counter}</p>
        </>
    );
};

export default About;