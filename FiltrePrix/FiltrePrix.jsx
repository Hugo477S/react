import { Component } from 'react';
import './FiltrePrix.css';

class FiltrePrix extends Component {

  render() {
    return (
      <div>
      <input type="text"
        id='price'
        name='price' />
      </div>

    );
  }
}

export default FiltrePrix;