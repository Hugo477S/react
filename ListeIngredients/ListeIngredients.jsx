import { Component } from 'react';
import './ListeIngredients.css';

class ListeIngredients extends Component {

  render()  {
      const {listesAliments} = this.props;
    return (
      <ul className='alim'>
        {listesAliments.map((listeAliment, index) => (
        <li key={index}>{listeAliment.toString()}</li>
  ))}
      </ul>
    );
  }
}

export default ListeIngredients;