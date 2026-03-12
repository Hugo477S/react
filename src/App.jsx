import { useReducer } from "react"
import Carte from '../Carte/Carte'
import Categorie from "../Categorie"
import ChoixIngredients from '../ChoixIngredients'
import FiltrePrix from '../FiltrePrix'
import FlexText from '../Flex-text/FlexText'
import Header from '../Header/Header'
import ListeIngredients from '../ListeIngredients/ListeIngredients'
import './App.css'

import burger from "/src/img/burgerDeBourge.jpeg"
import frites from "/src/img/fritesBizarres.jpeg"
import passion from "/src/img/fruitpassion.jpeg"
import magret from "/src/img/magret.jpeg"
import puree from "/src/img/puree.jpeg"
import riz from "/src/img/riz.jpeg"

const initialState = {
  cart: [],
  total: 0
}

function reducer(state, action) {

  switch (action.type) {

    case "ADD_PRODUCT":

      const existing = state.cart.find(p => p.id === action.product.id)

      if (existing) {
        const newCart = state.cart.map(p =>
          p.id === action.product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )

        return {
          cart: newCart,
          total: state.total + action.product.price
        }
      }

      return {
        cart: [...state.cart, { ...action.product, quantity: 1 }],
        total: state.total + action.product.price
      }

    case "REMOVE_PRODUCT":

      const product = state.cart.find(p => p.id === action.id)

      if (!product) return state

      if (product.quantity > 1) {

        const newCart = state.cart.map(p =>
          p.id === action.id
            ? { ...p, quantity: p.quantity - 1 }
            : p
        )

        return {
          cart: newCart,
          total: state.total - product.price
        }
      }

      const newCart = state.cart.filter(p => p.id !== action.id)

      return {
        cart: newCart,
        total: state.total - product.price
      }

    default:
      return state
  }
}

function App() {

const [state, dispatch] = useReducer(reducer, initialState)

const categories = ["Burger", "Pizza", "Kebab", "Poulet frit", "Accompagnements", "Desserts", "Boissons"]

const imgs = [burger, frites, passion, magret, puree, riz]

const flexTextes = [
["Burger", 10],
["Frites", 4],
["Fruit passion", 6],
["Magret", 18],
["Purée", 5],
["Riz", 3]
]

const listAliments = [
["patates", "orange", "caviar"],
["poulet", "brocoli", "poirreau", "riz", "avocat"],
["pain", "fromage"],
["ananas", "pâte à pizza", "mozarella"],
["ravioli", "bolognaise", "tomate"],
["ail", "oignon"]
]

  return (
    <>
    <Header/>

    <h2>Total panier : {state.total} $</h2>

    <div className='content'>

      <aside>
        <Categorie categories={categories}/>
        <FiltrePrix/>
        <ChoixIngredients/>
      </aside>

      <main className='menu'>

        {imgs.map((img, index) => (

          <Carte
            key={index}
            img={img}
            flexText={
              <FlexText
                dishName={flexTextes[index][0]}
                dishPrice={flexTextes[index][1]}
              />
            }

            listeIngredients={
              <ListeIngredients
                listesAliments={listAliments[index]}
              />
            }

            addProduct={() =>
              dispatch({
                type: "ADD_PRODUCT",
                product: {
                  id: index,
                  name: flexTextes[index][0],
                  price: flexTextes[index][1]
                }
              })
            }

            removeProduct={() =>
              dispatch({
                type: "REMOVE_PRODUCT",
                id: index
              })
            }

          />

        ))}

      </main>

    </div>
    </>
  )
}

export default App
