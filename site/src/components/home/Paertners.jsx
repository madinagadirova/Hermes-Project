import { Component } from "react";
import partnersLogo from "../../assets/partners1.jpeg";
import partners2Logo from "../../assets/partners2.jpeg";
import partners3Logo from "../../assets/partners3.jpeg";
import partners4Logo from "../../assets/partners4.jpeg";
import partners6Logo from "../../assets/partners6.jpeg";
import partners7Logo from "../../assets/partners7.jpeg";

class Partners extends Component {
    constructor() {
        super();
        this.state = {};
    }

    // Define logos as a class property
    logos = [
        partnersLogo,
        partners2Logo,
        partners3Logo,
        partners4Logo,
        partners6Logo,
        partners7Logo,
    ];

    render() {
        return (
            <div className="partners-icon-container">
                <h3>Əməkdaşlıqlar</h3>
                <div className="carousel-track">
                    {this.logos.map((logo, index) => (
                        <div className="carousel-slide" key={index}>
                            <img src={logo} alt={`Logo ${index}`} />
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Partners;
