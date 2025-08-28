import AppRouter from './router';
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText"
import {Header} from "./components/header";

function App() {

    gsap.registerPlugin(ScrollTrigger, SplitText)
    return (
        <>
            <Header />
            <AppRouter />
        </>
    )
}

export default App
