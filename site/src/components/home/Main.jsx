import { Component } from "react";
import Person from "./Person";
import personImg from "../../assets/info.jpeg"
import percentageImg from "../../assets/percentage.jpeg"
import carImg from "../../assets/car.jpeg"

class Main extends Component {
    constructor() {
        super();
        this.state = {
            person: [
                {
                    img_url: percentageImg,
                    h2: "Ilkin Odenis",
                    p: "25%-dən başlayaraq"
                },
                {
                    img_url: carImg,
                    h2: "Lizinq müddəti",
                    p: "12 aydan 36 aya gədər"
                },
            ]
        };
    }
    render() {
        return (
            <>
                <div className="main-container">
                    <img src={personImg} alt="person" />
                    <div className="main-info">
                        <h2>Şərtlərimiz</h2>
                        {this.state.person.map((obj) => <Person img_url={obj.img_url} h2={obj.h2} p={obj.p} />)}
                    </div>
                </div></>
        )
    }
}

export default Main;