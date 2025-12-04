import { Component } from "react";
import aboutImage from "../../assets/about-us.jpeg"
import car1Img from "../../assets/car1-img.jpeg"
import car2Img from "../../assets/car2-img.jpeg"
import car3Img from "../../assets/car3-img.jpeg"

class Info extends Component {
    constructor() {
        super()
        this.state = {}
    }
    render() {
        return (
            <div className="info-container">
                <div><h2>Lizinq nədir?</h2>
                <hr />
                    <p>
                        Ənənəvi olaraq, birdəfəlik ödənişlə avtomobil alıb dərhal ona sahib olardınız. Lakin alıcılar getdikcə daha çox başqa variantlara baxırlar və şəxsi avtomobil maliyyəsi və avtomobil lizinqi indi daha çox yayılmışdır.

                        Hal-hazırda bir çox yeni avtomobillərin icarəyə verilməsinə baxmayaraq, bir çox sürücü avtomobil icarəsinin nə olduğunu, onun necə işlədiyini və lizinqin faydalarının nə olduğunu bilmir.</p>
                    <h2>Avtomobil lizinqinin üstünlükləri nələrdir?</h2>
                    <hr />
                    <p>
                        Avtomobil lizinqinin əsas üstünlüyü ondan ibarətdir ki, siz minimal ilkin xərclə tamamilə yeni avtomobil əldə edirsiniz – adətən şəxsi müqavilə ilə satınalma kimi digər avtomobil maliyyələşdirmə növləri ilə müqayisədə xeyli azdır.

                        Digər üstünlüklərə asan proses daxildir və avtomobilin amortizasiyası ilə bağlı narahat olmaq lazım deyil, bu da aylıq xərcə daxil olur.

                        Büdcəniz daxilində alış-veriş etməyi və aylıq ödənişləri ödəyə bilsəniz, lizinq yaxşı seçim ola bilər.</p>
                </div>
                <div className="car-photo-container">
                    <img src={aboutImage} alt="car" />
                    <img src={car1Img} alt="car" />
                    <img src={car2Img} alt="car" />
                    <img src={car3Img} alt="car" />
                    </div>
            </div>
        )
    }
}

export default Info;