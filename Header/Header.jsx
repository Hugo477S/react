import { Component } from 'react';
import './Header.css';


class Header extends Component {

  render() {
    return (
      <header>
            <h1>Mon Restaurant</h1>
            <nav>
              <ul>
                <li>Mon Restaurant</li>
                <li>Menu</li>
              </ul>
            </nav>
      </header>
    );
  }
}

export default Header;