import { Component } from "react";
import { Link } from "react-router-dom";
import hermesFinance from "../assets/hermesfinance.jpg";
import hermesLogo from "../assets/site-logo.jpeg";
import bmwImg from "../assets/bmw.jpeg";
import audiImg from "../assets/audi.jpeg";
import toyotImg from "../assets/toyota.jpeg";
import nissanImg from "../assets/nissan.jpeg";
import chevroletImg from "../assets/chevrolet.jpeg";
import hondaImg from "../assets/honda.jpeg";
import voltImg from "../assets/volt.jpeg";
import teslaImg from "../assets/tesla.jpeg";
import jetourImg from "../assets/jetour.jpeg";
import hundaiImg from "../assets/hundai.jpeg";
import changanImg from "../assets/changan.jpeg";


class CombiNews extends Component {
    constructor() {
        super();
        this.state = {
            newsItems: [
                {
                    id: 1,
                    title: "20 aprel 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "17.03.2023",
                    imgSrc: voltImg,
                    link: "/News1"
                },
                {
                    id: 2,
                    title: "20 aprel 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "17.03.2023",
                    imgSrc: nissanImg,
                    link: "/News2"
                },
                {
                    id: 3,
                    title: "23 may 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbədən kənar iclası təyin edilmişdir.",
                    date: "13.04.2023",
                    imgSrc: hondaImg,
                    link: "/News3"
                },
                {
                    id: 4,
                    title: "10 iyul 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "01.06.2023",
                    imgSrc: chevroletImg,
                    link: "/News4"
                },
                {
                    id: 5,
                    title: "19 oktyabr 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "14.09.2023",
                    imgSrc: teslaImg,
                    link: "/News5"
                },
                {
                    id: 6,
                    title: "20 dekabr 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "13.11.2023",
                    imgSrc: jetourImg,
                    link: "/News6"
                },
                {
                    id: 7,
                    title: "10 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "02.12.2023",
                    imgSrc: bmwImg,
                    link: "/News7"
                },
                {
                    id: 8,
                    title: "11 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "02.12.2023",
                    imgSrc: audiImg,
                    link: "/News8"
                },
                {
                    id: 9,
                    title: "30 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "20.12.2023",
                    imgSrc: toyotImg,
                    link: "/News9"
                },
                {
                    id: 10,
                    title: "25 iyun 2024-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "21.05.2024",
                    imgSrc: hundaiImg,
                    link: "/News10"
                },
                {
                    id: 11,
                    title: "02 oktyabr 2024-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
                    date: "21.05.2024",
                    imgSrc: changanImg,
                    link: "/News11"
                },
                {
                    id: 12,
                    title: "Lizinq şirkətinin gəliri artıb, 1,3 milyon manata yaxın xalis mənfəət əldə edib.",
                    date: "31.08.2024",
                    imgSrc: hermesFinance,
                    link: "/News12"
                },
                {
                    id: 13,
                    title: "Lizinq şirkətinə əlavə maya qoyulur - səhmləri yerləşdiriləcək.",
                    date: "17.09.2024",
                    imgSrc: hermesLogo,
                    link: "/News13"
                }
            ]
        };
    }

    render() {
        return (
            <div className="news-container">
                <h1>Xəbərlər</h1>
                <div className="row news-about-container">
                    {this.state.newsItems.map((item) => (
                        <div key={item.id} className="col-lg-4 col-md-6 col-12 first-container">
                            <div className="blog-card">
                                <div className="blog-card-img">
                                    <Link to={item.link}>
                                        <img src={item.imgSrc} alt={item.title} style={{ cursor: 'pointer' }} />
                                    </Link>
                                </div>
                                <div className="blog-content">
                                    <p className="date">{item.date}</p>
                                    <h5 className="blog-content-title">
                                        <Link to={item.link}>
                                            {item.title}
                                        </Link>
                                    </h5>
                                    {/* <span className="subtitle">
                                        Lizinq fəaliyyətilə məşğul olan "Hermes Finance" ASC 2023-cü ili 1 milyon 255 min manat xalis mənfəət ilə başa vurub.
                                    </span> */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default CombiNews;
