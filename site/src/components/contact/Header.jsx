import { Component } from "react";

class Header extends Component {
    constructor() {
        super();
        this.state = {};
    }

    // Use history.push for navigation in class components
    clickButton = () => {
        window.location= "mailto:office@hermesfinance.az"
    };

    render() {
        return (
            <div className="header-contact-container">
                <div className="title">
                    <h2>Bizimlə əlaqə</h2>
                </div>
                <div className="contact-area">
                    <form
                        className="form-container"
                        action="https://hermesfinance.az/az/contact/post"
                        method="post"
                    >
                        <input
                            type="hidden"
                            name="_token"
                            autoComplete="off"
                        />
                        <div className="form-group">
                            <label htmlFor="contactFirstName">Adınız</label>
                            <input
                                type="text"
                                className="form-control"
                                id="contactFirstName"
                                name="name"
                                placeholder="Adınız daxil edin..."
                                required
                                autoFocus
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="contactEmail">E-poçt ünvanınız</label>
                            <input
                                type="email"
                                className="form-control"
                                id="contactEmail"
                                name="email"
                                placeholder="ad@example.com"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Telefon nömrəsi</label>
                            <input
                                type="tel"
                                className="form-control"
                                id="phone"
                                name="phone"
                                placeholder="+994 50 123-45-67"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <textarea
                                name="message"
                                id="contactMessage"
                                cols="30"
                                rows="5"
                                placeholder="Layihə haqqında məlumat..."
                            ></textarea>
                        </div>
                        <div className="contact-form-btn">
                            {/* Fix the onClick to pass a function reference */}
                            <button type="button" onClick={this.clickButton}>Başla</button>
                        </div>
                    </form>
                    <div className="contact-container">
                        <h3>Bizimlə əlaqə</h3>
                        <p>Tel: <a href="tel:+994552010047">+994552010047</a></p>
                        <h3>Satış və müştəri xidməti</h3>
                        <p>Bazar ertəsi - Cümə günü, səhər 9-dan axşam 6-ya qədər</p>
                        <h3>Ünvanımız</h3>
                        <p>Bakı şəhəri Nizami rayonu, Keşlə ŞTQ, Babək pr., ev 42a</p>
                    </div>
                </div>
            </div>
        );
    }
}

// Wrap your component with `withRouter` to provide history prop
export default Header;
