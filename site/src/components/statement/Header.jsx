import { Component } from "react";

class Header extends Component {

    downloadFilesByYear = (year) => {
        const filesByYear = {
            2020: [
                'Audit hesabatı (2020-ci il).pdf',
                'Maliyyə hesabatı (2020-ci il).pdf'
            ],
            2021: [
                'Audit hesabatı (2021-ci il).pdf',
                'Maliyyə hesabatı (2021-ci il).pdf'
            ],
            2022: [
                'Audit rəyi və maliyyə hesabatları (2022-ci il üzrə).pdf',
                'Maliyyə hesabatı (2022-ci il).pdf'
            ],
            2023: [
                'Maliyye hesabati 2023.pdf'
            ],
            2024: [
                "Hermes Finance ASC Audit hesabatı (2024).pdf"
            ]
        };

        const files = filesByYear[year] || [];

        files.forEach(fileName => {
            const link = document.createElement('a');
            link.href = `/finance/${fileName}`;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    render() {
        const years = [2020, 2021, 2022, 2023, 2024];

        return (
            <>
                <div className="header-statement">
                    <h1>Maliyyə/Audit hesabatları</h1>
                </div>

                {years.map((year) => (
                    <div key={year} className="header-statement-container">
                        <div className="lp-card">
                            <div className="col-md-7 col-xl-8 col-lg-9">
                                <div>
                                    <h3>Maliyyə/Audit hesabatı ({year})</h3>
                                </div>
                            </div>
                            <div className="button-container">
                                <button
                                    onClick={() => this.downloadFilesByYear(year)}
                                    aria-label={`Download ${year} Audit and Financial Reports`}
                                >
                                    Endir
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </>
        );
    }
}

export default Header;
