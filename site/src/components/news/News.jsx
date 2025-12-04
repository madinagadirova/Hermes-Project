import { Link } from 'react-router-dom';
import bmwImg from "../../assets/bmw.jpeg";
import audiImg from "../../assets/audi.jpeg";
import toyotImg from "../../assets/toyota.jpeg";
import nissanImg from "../../assets/nissan.jpeg";
import chevroletImg from "../../assets/chevrolet.jpeg";
import hondaImg from "../../assets/honda.jpeg";
import voltImg from "../../assets/volt.jpeg";
import teslaImg from "../../assets/tesla.jpeg";
import jetourImg from "../../assets/jetour.jpeg";
import luxgenImg from "../../assets/changan.jpeg";
import bmw3 from "../../assets/bmw3.jpeg"

function News() {
    const newsList = [
        {
            id: 1,
            title: "10 yanvar 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "02.12.2022",
            imgSrc: voltImg,
            link: "/News1"
        },
        {
            id: 2,
            title: "11 yanvar 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "02.12.2022",
            imgSrc: nissanImg,
            link: "/News2"
        },
        {
            id: 3,
            title: "11 yanvar 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "20.12.2022",
            imgSrc: hondaImg,
            link: "/News3"
        },
        {
            id: 4,
            title: "20 aprel 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "17.03.2023",
            imgSrc: chevroletImg,
            link: "/News4"
        },
        {
            id: 5,
            title: "23 may 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "13.04.2023",
            imgSrc: luxgenImg,
            link: "/News4"
        },
        {
            id: 6,
            title: "10 iyul 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "01.06.2023",
            imgSrc: teslaImg,
            link: "/News5"
        },
        {
            id: 7,
            title: "19 oktyabr 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "14.09.2023",
            imgSrc: jetourImg,
            link: "/News6"
        },
        {
            id: 8,
            title: "20 dekabr 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "13.11.2023",
            imgSrc: bmwImg,
            link: "/News7"
        },
        {
            id: 9,
            title: "25 iyun 2024-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "21.05.2024",
            imgSrc: audiImg,
            link: "/News8"
        },
        {
            id: 10,
            title: "30 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "31.08.2024",
            imgSrc: toyotImg,
            link: "/News9"
        },
        {
            id: 11,
            title: 'Lizinq şirkətinə əlavə maya qoyulur - səhmləri yerləşdiriləcək.',
            date: '17.09.2024',
            imgSrc: "https://www.motorbiscuit.com/wp-content/uploads/2022/01/White-fully-loaded-new-2022-Mercedes-Benz-S-Class-S-580-4MATIC-Executive-Line-parked-near-a-house.jpg",
        },
        {
            id: 12,
            title: 'Lizinq şirkətinin gəliri artıb, 1,3 milyon manata yaxın xalis mənfəət əldə edib.',
            date: '19.09.2024',
            imgSrc: 'https://lexuspartsdirect.co.uk/wp-content/uploads/2021-lexus-ux-gallery-exterior-01-1920x1080_tcm-3157-2110977-1024x576.jpg',
        },
        {
            id: 13,
            title: `
                    Təsisçilərinin Növbəti Ümumi Yığıncağı təyin edilməsi haqqında.`,
            date: '15.04.2025',
            imgSrc: bmw3,
        },
    ];

    return (
        <>
            <div className='news'>
                <h1>Xəbərlər</h1>
            </div>
            <section className="all_blogs-area h-100">
                <div className="news-container">
                    <div className="row m-auto">
                        <div className="col-lg-4 col-xl-4 col-md-3 col-12 "></div>
                    </div>
                    <div className="row first">
                        {newsList.map(news => (
                            <div key={news.id} className="col-lg-3 col-md-6 col-12">
                                <div className="blog-card">
                                    <div className="blog-card-img">
                                        <Link to={`/news/${news.id}`}>
                                            <img src={news.imgSrc} alt={news.title} className='w-100' />
                                        </Link>
                                    </div>
                                    <div className="blog-content">
                                        <p className="date">{news.date}</p>
                                        <h5 className="blog-content-title">
                                            <Link to={`/news/${news.id}`}>
                                                {news.title}
                                            </Link>
                                        </h5>
                                        <span className="subtitle">{news.description}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default News;
