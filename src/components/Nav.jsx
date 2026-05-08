import { NavLink } from 'react-router-dom';

function Nav() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>{' '}
      <NavLink to="/products">Products</NavLink>{' '}   
      <NavLink to="/products/create">Create Product</NavLink>
    </nav>
  );
}

export default Nav;