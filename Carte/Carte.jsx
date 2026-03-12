import { Component } from 'react';
import Button from "../Button/Button";
import './Carte.css';

class Carte extends Component {

  render() {

    const {img, flexText, listeIngredients, addProduct, removeProduct} = this.props;

    return (
      <div className='carte'>

        <img src={img}/>

        <div>
          {flexText}
          {listeIngredients}

          <Button color="green" size="md" onClick={addProduct}>
            Ajouter au panier
          </Button>

          <Button color="red" size="md" onClick={removeProduct}>
            Retirer du panier
          </Button>

        </div>

      </div>
    );
  }
}

export default Carte;
