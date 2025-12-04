import { Component } from "react";
import siteLogo from "../../assets/site-logo.jpeg"
import emailIcon from "../../assets/email-icon.jpeg"
import phoneIcon from "../../assets/phone-icon.jpeg"
import addressIcon from "../../assets/address-icon.jpeg"

class Footer extends Component {
    constructor() {
        super();
        this.state = {};
    }

    render() {
        return (
            <>
            <hr />
                <div className="footer-container">
                    <footer className="footer-area">
                        <div className="footer-top">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-12 col-md-12 col-12">
                                        <div className="footer-logo">
                                            <a href="https://hermesfinance.az/az">
                                                <img src={siteLogo} alt="Hermes Finance Logo" />
                                            </a>
                                        </div>
                                        <div className="top-content">
                                            <p>
                                                Əgər avtomobil lizinqi barədə daha ətraflı məlumat əldə etmək istəyirsinizsə,  və ya xüsusi
                                                suallarınız varsa,  bizimlə əlaqə saxlaya
                                                bilərsiniz.
                                            </p>
                                        </div>
                                    </div>
    
                                    {/* Keçidlər Section */}
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="footer-widget">
                                            <h4 className="footer-widget-title">Keçidlər</h4>
                                            <ul className="footer-links">
                                                <li><a href="https://hermesfinance.az/">Ana səhifə</a></li>
                                                <li><a href="https://hermesfinance.az/about">Haqqımızda</a></li>
                                                <li><a href="https://hermesfinance.az/partner">Əməkdaşlıqlar</a></li>
                                                <li><a href="https://hermesfinance.az/statement">Maliyyə Hesabatı</a></li>
                                                <li><a href="https://hermesfinance.az/contact">Əlaqə</a></li>
                                            </ul>
                                        </div>
                                    </div>
    
                                    {/* Sosial Şəbəkələr Section */}
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="footer-widget">
                                            <h4 className="footer-widget-title">Sosial Şəbəkələr</h4>
                                            <ul className="footer-links">
                                                <li><a href="https://www.facebook.com/hermesfinanceazerbaijan" target="__blank">Facebook</a></li>
                                                <li><a href="https://www.instagram.com/hermes_finance/" target="__blank">Instagram</a></li>
                                            </ul>
                                        </div>
                                    </div>
    
    
                                    {/* Bizimlə Əlaqə Section */}
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="footer-widget footer-contact">
                                            <h4 className="footer-widget-title">Bizimlə Əlaqə</h4>
                                            <ul className="footer-contact-list">
                                                <li>
                                                    <a href="mailto:office@hermesfinance.az">
                                                        <img src={emailIcon} alt="Email Icon" />
                                                        <span>office@hermesfinance.az</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="tel:+994552010047">
                                                        <img src={phoneIcon} alt="Phone Icon" />
                                                        <span>+994 55 201 00 47</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <img src={addressIcon} alt="Address Icon" />
                                                    <span className="address">Baki şəhəri Nizami rayonu, Keşlə ŞTQ, Babək pr., ev 42a</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
    
                        <div className="footer-bottom">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-12 col-md-12 col-12">
                                        <div className="copyright">
                                            <span>© 2024. <b>Hermes Finance</b> Bütün hüquqlar qorunur.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>
            </>
        );
    }
}

export default Footer;
