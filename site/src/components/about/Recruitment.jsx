import { Component } from "react";

class Recruitment  extends Component{
    constructor(){
        super()
        this.state= {}
    }
    render(){
        return(
            <div className="recruitment-container">
                <img src={this.props.img_url} />
                <div>
                    <h4>{this.props.h3}</h4>
                    <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
                </div>
            </div>
        )
    }
}
export default Recruitment;