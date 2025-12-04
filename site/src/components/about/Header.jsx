import { Component } from "react";
class Header extends Component{
    constructor(){
        super();
        this.state={};
    }
    render(){
        return(
            <div className="header-about-container">
                <h1>Haqqımızda</h1>
                <p>"Hermes Finance" ASC 2018-ci ildə təsis edilmişdir. Şirkətimiz artıq bir neçə ildir öz müştəriləri üçün müxtəlif lizinq paketləri təqdim etməkdədir. Hədəfimiz ölkə daxilində biznes mühitinə daha çox dəstək olmaq və uyğun şərtlərlə bir çox sahibkarın arzularını reallaşdırmasında aktiv rol oynamaqdır.</p>
            </div>
        )
    }
}
export default Header;