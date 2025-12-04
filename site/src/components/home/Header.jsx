import React, { Component } from "react";
import siteImg from "../../assets/site-logo.jpeg";
import arrowSvg from "../../assets/arrow.png";

class Header extends Component {
    constructor() {
        super();
        this.state = {};
    }

    // Open the site in a new tab
    hermesSite = () => {
        window.open("https://hermesfinance.az", "_blank");
    };

    render() {
        return (
            <div className="header-container">
             <div className="header-info">
                    <div className="site-logo-container">
                        <h1>Şirkət haqqında</h1>
                    </div>
                    <p>
                        "Hermes Finance" ASC 2018-ci ildə təsis edilmişdir. Şirkətimiz artıq
                        bir neçə ildir öz müştəriləri üçün müxtəlif lizinq paketləri təqdim
                        etməkdədir. Hədəfimiz ölkə daxilində biznes mühitinə daha çox dəstək
                        olmaq və uyğun şərtlərlə bir çox sahibkarın arzularını
                        reallaşdırmasında aktiv rol oynamaqdır.
                    </p>
             </div>
                    <img src={arrowSvg} alt="arrow icon" />
            </div>
        );
    }
}

export default Header;
