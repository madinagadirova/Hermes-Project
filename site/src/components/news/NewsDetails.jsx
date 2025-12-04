import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Carousel } from "react-bootstrap";
import hermes1 from "../../assets/hermes-hesabat.jpg";
import hermes2 from "../../assets/hermes-1.jpg";
import hermes3 from "../../assets/hermes-2.jpg";
import bmwImg from "../../assets/bmw.jpeg";
import audiImg from "../../assets/audi.jpeg";
import toyotImg from "../../assets/toyota.jpeg";
import nissanImg from "../../assets/nissan.jpeg";
import chevroletImg from "../../assets/chevrolet.jpeg";
import hondaImg from "../../assets/honda.jpeg";
import voltImg from "../../assets/volt.jpeg";
import teslaImg from "../../assets/tesla.jpeg";
import jetourImg from "../../assets/jetour.jpeg";
import luxgenImg from "../../assets/changan.jpeg"
import bmw3 from "../../assets/bmw3.jpeg"


function NewsDetails() {
    const { newsId } = useParams();
    const parsedNewsId = parseInt(newsId, 10);

    const newsContent = [
        {
            id: 1,
            title: "10 yanvar 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "02.12.2022",
            image: voltImg,
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “Caspian Auto İmport” ASC-nin 2022-ci ilin mənfəətindən divident olaraq, “Hermes Finance” ASC-yə ödənilmiş məbləğdən dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 10 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            link: "/News1"
        },
        {
            id: 2,
            title: "11 yanvar 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "02.12.2022",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin 2022-ci il tarixinə bölüşdürülməmiş mənfəətinin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 11 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            image: nissanImg,
            link: "/News2"
        },
        {
            id: 3,
            title: "11 yanvar 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "20.12.2022",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin 2022-ci il tarixinə bölüşdürülməmiş mənfəətinin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 30 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            image: hondaImg,
            link: "/News3"
        },
        {
            id: 4,
            title: "20 aprel 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "17.03.2023",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “Caspian Auto İmport” ASC-dən alınmış dividendin mənfəət olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 20 aprel 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            image: chevroletImg,
            link: "/News4"
        },
        {
            id: 5,
            title: "23 may 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "13.04.2023",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “Caspian Auto İmport” ASC-dən alınmış dividendin mənfəət olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 23 may 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbədən kənar iclası təyin edilmişdir.",
            image: luxgenImg,
            link: "/News4"
        },
        {
            id: 6,
            title: "10 iyul 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "01.06.2023",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “Caspian Auto İmport” ASC-nin 2023-cü ilin mənfəətindən divident olaraq, “Hermes Finance” ASC-yə ödənilmiş məbləğin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 10 iyul 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir. ",
            image: teslaImg,
            link: "/News5"
        },
        {
            id: 7,
            title: "19 oktyabr 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "14.09.2023",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “Caspian Auto İmport” ASC-nin 2023-cü ilin mənfəətindən divident olaraq əldə etdiyi vəsaitin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 19 oktyabr 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir. ",
            image: jetourImg,
            link: "/News6"
        },
        {
            id: 8,
            title: "20 dekabr 2023-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "13.11.2023",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “Caspian Auto İmport” ASC-nin 2023-cü ilin mənfəətindən divident olaraq əldə etdiyi vəsaitin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 20 dekabr 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir. ",
            image: bmwImg,
            link: "/News7"
        },
        {
            id: 9,
            title: "25 iyun 2024-cü il tarixi, saat 10:00-a Hermes Finance ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "21.05.2024",
            description: " ”Hermes Finance” Açıq Səhmdar Cəmiyyəti tərəfindən 500 ( beş yüz) ədəd adi, adlı, sənədsiz səhmlərin buraxılışının təsdiq edilməsi barədə 25 iyun 2024-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            image: audiImg,
            link: "/News8"
        },
        {
            id: 10,
            title: "30 yanvar 2023-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir.",
            date: "31.08.2024",
            description: "”Hermes Finance” Açıq Səhmdar Cəmiyyətinin 2023-cü il tarixinə bölüşdürülməmiş mənfəətinin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ilə bağlı 02 oktyabr 2024-cü il tarixi, saat 10:00-a ASC-nin inzibati binasında Səhmdarların növbəti iclası təyin edilmişdir. ",
            image: toyotImg,
            link: "/News9"
        },
        {
            id: 11,
            title: 'Hermes Finance lizinq şirkətinə əlavə maya qoyulur - səhmləri yerləşdiriləcək',
            date: '17.09.2024',
            image: "https://www.motorbiscuit.com/wp-content/uploads/2022/01/White-fully-loaded-new-2022-Mercedes-Benz-S-Class-S-580-4MATIC-Executive-Line-parked-near-a-house.jpg",
            description:
                `17 sentyabr 2024-cü il tarixində Bakı Fond Birjasının (BFB) Listinq Komitəsinin qərarı ilə lizinq şirkəti "Hermes Finance” ASC-nin 150 min manatlıq səhmləri Bakı Fond Birjasında standart bazar seqmentində listinqə daxil edilmib.
                Birjanın yaydığı məlumata görə, qeyd olunan səhmlərinin yerləşdirilməsi Bakı Fond Birjasında abunə yazılışı üsulu ilə həyata keçiriləcəkdir.
                Reklam_3_11
                17 sentyabr 2024 - cü il tarixindən başlayaraq 19 sentyabr 2024 - cü il tarixinə kimi 3  gün ərzində "Hermes Finance” ASC-nin səhmləri üzrə abunə yazılışı baş tutacaqdır. Səhmlər üzrə yerləşdirmə 20 sentyabr 2024-cü il tarixində baş tutacaqdır.
                Yerləşdirmə uğurla yekunlaşarsa "Hermes Finance” ASC-nin nizamnamə kapitalı 750 min manatdan 900 min manata yüksələcəkdir. 
                Səhmlər üzrə məlumat aşağıdakı kimidir:
                Emitentin adı: "Hermes Finance” ASC
                Dövlət qeydiyyat nömrəsi – İSİN: AZ1001020523
                Səhmlərin növü və forması: Səhm adi, sənədsiz, adlı
                Ticarət üsulu / forması: Kütləvi / Abunə yazılışı
                Səhmlərin sayı: 500(ədəd)
                İlkin ticarət qiyməti: 300 manat
                Buraxılış həcmi: 150 000 manat
                Anderrayter: “Assist Finance İ.Ş.” ASC
                Ticarətə buraxılma tarixi: 20.09.2024`
        },
        {
            id: 12,
            title: "Hermes Finance lizinq şirkətinin gəliri artıb, 1,3 milyon manata yaxın xalis mənfəət əldə edib",
            date: '19.09.2024',
            image: 'https://lexuspartsdirect.co.uk/wp-content/uploads/2021-lexus-ux-gallery-exterior-01-1920x1080_tcm-3157-2110977-1024x576.jpg',
            description: `Lizinq fəaliyyətilə məşğul olan "Hermes Finance" ASC 2023-cü ili 1 milyon 255 min manat xalis mənfəət ilə başa vurub. Şirkət 2022-ci ili 1 milyon 457 min manat xalis mənfəət ilə bağlamışdı. Beləliklə, "Hermes Finance"ın xalis mənfəəti 2023-cü ildə 2022-ci illə müqayisədə 202 min manat və ya 13,8% azalıb.
            
            Marja.az Şirkətin konsolidə edilmiş maliyyə hesabatlarına istinadən xəbər verir ki, Hermes Finance şirkətin faiz gəlirləri 2022-ci ildə 5 milyon 177 min manat ikən, 2023-cü ildə 6 milyon 281 min manata yüksəlib (1 milyon 104 min manat və ya 17,6% artıb). Həmçinin faiz xərcləri 749 min manat və ya 28,4% artaraq 3 milyon 380 min manat təşkil edib.

            Ötən il "Hermes Finance" ehtimal olunan kredit zərərləri üçün ehtiyata ayırma etdiyi, ümumi, inzibati və işçi heyəti xərcləri artığı üçün xalis mənfəəti aşağı düşüb. 

            2023-cü ildə "Hermes Finance"ın 6 milyon 281 min manat gəlirinə qarşı, cəmi xərcləri 5 milyon 26 min manat təşkil edib. 2022-ci ildə Şirkətin gəliri 5 milyon 177 min manat, cəmi xərcləri 3 milyon 720 min manat təşkil etmişdi. Beləliklə, ötən il Hermes Finance şirkətin gəlirinin 1 milyon 104 min manat artmasına qarşı xərcləri 1 milyon 306 min manat artıb. Bu səbəbdən Şirkətin xalis mənfəəti 202 min manat azalıb.

            Ötən il Hermes Finance şirkətin lizinq portfeli (maliyyə icarələri üzrə xalis investisiya) 1 milyon 241 min manat azalaraq 24 milyon 158 min manata geriləyib. 31 Dekbar 2023-cü il tarixində Hermes Finance 30 milyon 494 min manat cəmi aktivlərə malik olub. Şirkət 2022-ci ilin sonunda 33 milyon 233 min manat cəmi aktivlərə malik idi. 

            18 may 2018-ci il tarixində təsis edilmiş Hermes Finance şirkətin ASC-nin səhmdarları Sadiq Səbinə (50%), Mehrəliyeva-Rzayeva Nuranə (16%) və Cəfərov Rəvandır (34%). Şirkətə son nəzarəti Rəvan Cəfərov həyata keçirir. 

            Lizinq şirkəti olan Caspian Auto İmport ASC-nin 100%-i Hermes Finance ASC-yə məxsusdur. 

            Xəbər verdiyimiz kimi, 7 sentyabr 2024-cü il tarixində Bakı Fond Birjasının (BFB) Listinq Komitəsinin qərarı ilə lizinq şirkəti Hermes Finance ASC-nin 150 min manatlıq səhmləri Bakı Fond Birjasında standart bazar seqmentində listinqə daxil edilmib. 17 sentyabr 2024-cü il tarixindən başlayaraq 19 sentyabr 2024-cü il tarixinə kimi 3  gün ərzində "Hermes Finance” ASC-nin səhmləri üzrə abunə yazılışı aparılacaqdır. Səhmlər üzrə yerləşdirmə 20 sentyabr 2024-cü il tarixində baş tutacaqdır. Yerləşdirmə uğurla yekunlaşarsa "Hermes Finance” ASC-nin nizamnamə kapitalı 750 min manatdan 900 min manata yüksələcəkdir.`,
        },
        {
            id: 13,
            title: `Təsisçilərinin Növbəti Ümumi Yığıncağı təyin edilməsi haqqında.`,
            date: '15.04.2025',
            image: bmw3,
            description: ` HERMES FİNANCE ASC	
            HERMES FİNANCE” Açıq Səhmdar Cəmiyyətinin
            30 may 2025-ci il tarixində, saat 10:00-da  Bakı şəhəri
            Xətai Rayonu Nobel pr 36 Ağ Şəhər Mərkəz Bulvarı küçəsi ünvanında yerləşən inzbati ofisində
            Təsisçilərinin Növbəti Ümumi Yığıncağı təyin edilsin.
            Gündəlikdə duran məsələ:
            1.1.    ”Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsis paylarının, səhmdarların dəyişdirilməsi və nizamnaməsinə dəyişiklik edilməsi;
            1.2.    ”Hermes Finance” Açıq Səhmdar Cəmiyyətinin “Baku Leasing” MMC-də olan 50 % təsis payının alqı-satqısı;
            1.3.”Hermes Finance” Açıq Səhmdar Cəmiyyətinin 2024-cü il üçün müstəqil audit rəyi və maliyyə hesabatlarının təsdiq edilməsi.
            1.4..”Hermes Finance” Açıq Səhmdar Cəmiyyətinin 2024-cü il tarixinə və 2025-ci ilin iyun ayının 1-dək  bölüşdürülməmiş mənfəətinin dividend olaraq təsisçilərə verilməsinin təsdiqlənməsi ;
            1.5.Hermes Finance” Açıq Səhmdar Cəmiyyətinin təsisçisi olduğu “BAKU LEASİNG” MMC-nin 2024-cü il tarixinə və 2025-ci ilin iyun ayının 1-dək hesablanmış mənfəətindən divident olaraq “HERMES FİNANCE” ASC-yə ödənilmiş vəsaitin dividend olaraq Cəmiyyətin təsisçilərinə verilməsinin təsdiqlənməsi .`,
        },
    ];
    const handleImageClick = (e) => {
        const imgElement = e.target;

        if (imgElement.requestFullscreen) {
            imgElement.requestFullscreen();
        } else if (imgElement.webkitRequestFullscreen) {
            imgElement.webkitRequestFullscreen();
        } else if (imgElement.msRequestFullscreen) {
            imgElement.msRequestFullscreen();
        }
    };



    const newsItem = newsContent.find(news => news.id === parsedNewsId);
    const relatedNews = newsContent
        .filter(news => news.id !== parsedNewsId)
        .slice(0, Math.min(12, newsContent.length - 1));

    if (!newsItem) {
        return <p>News not found!</p>;
    }

    return (
        <div className="first-news-container">
            {/* News Details */}
            <h1>{newsItem.title}</h1>
            <p>{newsItem.date}</p>
            <img src={newsItem.image} alt={newsItem.title} className="images" />
            <p>{newsItem.description}</p>

            {/* Carousel Section */}
            {newsItem.images && newsItem.images.length > 0 && (
                <div className="images-container">
                    <Carousel>
                        {newsItem.images.map((image, index) => (
                            <Carousel.Item key={index}>
                                <img
                                    className="d-block"
                                    src={image.src}
                                    alt={`Slide ${index}`}
                                    onClick={handleImageClick}
                                />
                            </Carousel.Item>
                        ))}
                    </Carousel>
                </div>
            )}

            {/* Related News Section */}
            <div className="details-news">
                <section className="all_blogs-area h-100">
                    <Carousel controls={false} interval={2000} className="related-news-carousel">

                        {Array.from({ length: Math.ceil(relatedNews.length / 3) }).map((_, index) => {
                            const newsSlice = relatedNews.slice(index * 3, (index + 1) * 3);
                            return (
                                <Carousel.Item key={index}>
                                    <div className="row">
                                        {newsSlice.map(news => (
                                            <div key={news.id} className="col-lg-4 col-md-6 col-12">
                                                <div className="blog-card">
                                                    <div className="blog-card-img">
                                                        <Link to={`/news/${news.id}`}>
                                                            <img src={news.image} alt={news.title} className="images-conta" />
                                                        </Link>
                                                    </div>
                                                    <div className="blog-content">
                                                        <p className="date">{news.date}</p>
                                                        <h5 className="blog-content-title">
                                                            <Link to={`/news/${news.id}`}>{news.title}</Link>
                                                        </h5>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Carousel.Item>
                            );
                        })}
                    </Carousel>
                </section>
            </div>

            {/* Hermes Logo */}
            <a href="/news">
                <img
                    className="logo"
                    src="https://marja.az/storage/thumbnail/cover/cdn/2024/sentyabr/11/hermes.jpg"
                    alt="Hermes Logo"
                />
            </a>

            {/* Partners Section */}
            <div className="partners">
                <h5>Sadiq Səbinə</h5>
                <h5>Mehrəliyeva-Rzayeva Nuranə</h5>
                <h5>Rəvan Cəfərov</h5>
                <h5>Caspian Auto Import</h5>
            </div>
        </div>
    );
}

export default NewsDetails;
