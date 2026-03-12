import { Component } from 'react';
import './ChoixIngredients.css';

class ChoixIngredients extends Component {

  render() {
    const listAliments = ["patates", "orange", "caviar", "poulet", "brocoli", "poirreau", "riz", "avocat", "pain", "fromage", "ananas", "pâte à pizza", "mozarella", "ravioli", "bolognaise", "tomate", "ail", "oignon"]
    return (
      <ul className='choixIngredients'>
        {listAliments.map((aliment, index) => (
          <li id={index}>{aliment}</li>
        ))}
      </ul>
    );
  }
}

export default ChoixIngredients;