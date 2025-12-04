import { Component } from "react";
import { Link, Outlet } from "react-router-dom";
import siteLogo from "../../assets/site-logo.jpeg";

class Layout extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    componentDidMount() {
        const menu = document.getElementById("menu_btn");
        const navbar = document.querySelector(".navbar");

        // Menu toggle functionality
        menu.onclick = () => {
            menu.classList.toggle("fa-times");
            navbar.classList.toggle("active");
        };

        // Handle scroll behavior
        window.onscroll = () => {
            if (window.scrollY > 0) {
                document.querySelector(".header").classList.add("active");
            } else {
                document.querySelector(".header").classList.remove("active");
            }

            menu.classList.remove("fa-times");
            navbar.classList.remove("active");
        };

        // Check scroll position on page load
        window.onload = () => {
            if (window.scrollY > 0) {
                document.querySelector(".header").classList.add("active");
            } else {
                document.querySelector(".header").classList.remove("active");
            }
        };
    }

    render() {
        const { newsItems } = this.props; // Assume newsItems is passed as a prop

        return (
            <>
                <header className="header">
                    <div id="menu_btn" className="fas fa-bars" aria-label="Toggle Menu"></div>
                    <Link to="/"><img src={siteLogo} alt="Site Logo" /></Link>
                    <nav className="navbar">
                        <Link to="/">Ana səhifə</Link>
                        <Link to="/about">Haqqımızda</Link>
                        <Link to="/statement">Hesabat</Link>
                        <Link to="/partner">Əməkdaşlıq</Link>
                        <Link to="/news">Xəbərlər</Link>
                        {newsItems && newsItems.map(news => (
                            <Link key={news.id} to={`/news/${news.id}`}>
                                {news.title}
                            </Link>
                        ))}
                        <Link to="/contact">Əlaqə</Link>
                    </nav>
                </header>
                <Outlet />
            </>
        );
    }
}

export default Layout;
