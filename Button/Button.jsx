import { Component } from 'react';
import './Button.css';

class Button extends Component {

  render() {

    const {children, color, size, onClick} = this.props;

    return (

      <button
        onClick={onClick}
        className={`btn btn-${size} btn-${color}`}
      >
        {children}
      </button>

    );
  }
}

export default Button;
