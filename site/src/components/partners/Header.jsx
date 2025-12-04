import { Component } from "react";
import img1 from "../../assets/statement/assits.jpeg"
import img3 from "../../assets/statement/ata-sigorta.jpeg"
import img4 from "../../assets/statement/atesgah.jpeg"
import img5 from "../../assets/statement/baki-sigorta.jpeg"
import img6 from "../../assets/statement/bank-btb.jpeg"
import img7 from "../../assets/statement/Changai.jpeg"
import img8 from "../../assets/statement/KIA.jpeg"
import img9 from "../../assets/statement/mega-sigorta.jpeg"
import img10 from "../../assets/statement/mercedes-benz.jpeg"
import img11 from "../../assets/statement/Mitshubishi.jpeg"
import img12 from "../../assets/statement/neo-motors.jpeg"
import img13 from "../../assets/statement/pasha-bank.jpeg"
import img14 from "../../assets/statement/pasha-sigorta.jpeg"
import img15 from "../../assets/statement/progress.jpeg"
import img16 from "../../assets/statement/qala-sigorta.jpeg"
import img17 from "../../assets/statement/senaye-sigorta.jpeg"
import img18 from "../../assets/statement/toyota.jpeg"
import img19 from "../../assets/statement/unibank.jpeg"
import img20 from "../../assets/statement/unicapital.jpeg"
import img21 from "../../assets/statement/ziraatbank.jpeg"

class Header extends Component {
    constructor() {
        super()
        this.state = {}
    }
    render() {
        return (
            <div className="header-partners-container">
                <div className="headerinfo"> <h1>Hermes Finance ilə əməkdaşlıq edən şirkətlər</h1></div>
                <div className="partners-img">
                    <a href="http://localhost:5173/"><img src={img1} alt="assits" /></a   >
                    <a> <img src={img3} alt="atasigorta" /></a>
                    <a>  <img src={img4} alt="ateshgah" /></a>
                    <a><img src={img5} alt="baki-sigorta" /></a>
                    <a>  <img src={img9} alt="mega-sigorta" /></a>
                    <a>  <img src={img14} alt="pasha-sigorta" /></a>
                    <a> <img src={img15} alt="progress" /></a>
                    <a> <img src={img16} alt="qala-sigorta" /></a>
                    <a>     <img src={img17} alt="senaye-sigorta" /> </a>
                    <a> <img src={img6} alt="bank-btb" /></a>
                    <a>    <img src={img13} alt="pasha-bank" /></a>
                    <a> <img src={img19} alt="unibank" /></a>
                    <a>   <img src={img20} alt="unicapital" /></a>
                    <a>  <img src={img21} alt="ziraatbank" /></a>
                    <a>  <img src={img7} alt="changai" /></a>
                    <a>  <img src={img8} alt="kia" /></a>
                    <a>  <img src={img10} alt="mercedes-benz" /></a>
                    <a>  <img src={img11} alt="mitshubishi" /></a>
                    <a> <img src={img12} alt="neo-motors" /></a>
                    <a>       <img src={img18} alt="toyota" /></a>
                </div>
            </div>
        )
    }
}

export default Header;