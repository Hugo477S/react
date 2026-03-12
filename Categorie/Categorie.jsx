import { Component } from 'react';
import './Categorie.css';



class Categorie extends Component {
  

  render()  {
    const {categories} = this.props;
    return (
      <ul className='categories'>
        <li className='category'>Catégorie</li>
        {categories.map((categorie, index) => (
          <li id={index}>{categorie}</li>
  ))}
      </ul>
    );
  }
}

export default Categorie;