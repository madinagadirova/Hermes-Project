import { Component } from "react";

class Person extends Component {
    constructor() {
        super();
        this.state = {};
    }
    render() {
        return (
            <div className="person-container">
                <img src={this.props.img_url} />
                <h4>{this.props.h2}</h4>
                <p>{this.props.p}</p>
            </div>
        )
    }
}

export default Person;