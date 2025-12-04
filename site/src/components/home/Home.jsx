import { Component } from "react";
import Header from "./Header";
import Main from "./Main";
import Info from "./Info";
import Partners from "./Paertners";

class Home extends Component {
    constructor() {
        super();
        this.state = {};
    }

    render() {
        return (
            <>
                <Header />
                <Info />
                <Main />
                <Partners /> {/* Add Calculation component here */}
            </>
        );
    }
}

export default Home;
