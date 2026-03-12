import { Component } from 'react';
import './Flex-text.css';

class FlexText extends Component {
  // constructor(props){
    // super(props);
    // this.state = {};
  // }

  // componentDidMount(){}
  // componentWillUnmount(){}

  // shouldComponentUpdate(){}
  // componentDidUpdate(){}

  render() {
    const {dishName, dishPrice} = this.props;
    return (
      <p className='flexText'><span>${dishName}</span><span>${dishPrice}</span></p>
    );
  }
}

export default FlexText;