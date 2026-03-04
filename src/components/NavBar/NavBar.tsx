import './NavBar.css';
// import { MdShoppingCart } from "react-icons/md";
import {Search, ShoppingCart, User} from 'lucide-react';



export function NavBar() {
  return (
    <nav className="navbar">
        <img src="./LogoHomeSection.png" className="logo-navbar" alt="Logo NavBar" />
      <div className="input-search-container">
        <input type="text" placeholder="Buscar" className="search-input" ></input>
        <Search className="search-icon" />
      </div>
      <div className="user-cart-icons">
        <User className="user-icon"/>
        <ShoppingCart  className="shopping-cart-icon"/>
      </div>

      {/* adicionar um linha abaixo HORIZONTAL */}
    


     
     
    </nav>
  );
}