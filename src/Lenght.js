import './Lenght.css';
import React from 'react';

class Lenght extends React.Component
{
    constructor(props)
    {
        super(props);
        this.state = {
            length: 100
        }
    }

    setLenght = () =>
    {
        document.getElementById("square").style.width = this.state.length;
        document.getElementById("square").style.height = this.state.height;
    }

    inc = () =>
    {
        this.setState({length: this.state.length + 10});
        this.setLenght();
    }
    dec = () =>
    {
        this.setState({length: this.state.length - 10});
        this.setLenght();
    }
    reset = () =>
    {
        this.setState({length:100})
        this.setLenght();
    }

    render()
    {
        return(
            <div>
                <button onClick={this.inc}>Inc</button>
                <button onClick={this.dec}>Dec</button>
                <button onClick={this.reset}>Reset</button>
                <div id='square' style={{width:this.state.length}}></div>
            </div>
        );
    }

}
export default Lenght;