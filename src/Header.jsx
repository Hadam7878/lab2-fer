
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function Header({ cartQuantity }) {
  return (
    <header className="d-flex justify-content-between align-items-center p-3 bg-dark text-white object-fit-contain">
      <div className="logo d-flex align-items-center">
        <img src="/download.jpg" alt="Shop Fashion" style={{height: '40px'}} />
        <span className="ms-2 fs-4 fw-bold">Fashion Shop</span>
      </div>
<h6 className='headerItem'>Home</h6>
      <h6 className='headerItem'>product</h6>
      <h6 className='headerItem'>Men</h6>
      <h6 className='headerItem'>Women</h6>
      <h6 className='headerItem'>Contact</h6>

      <div className="cart position-relative">
        <i className="bi bi-cart3 fs-3"></i>
        {cartQuantity > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
            {cartQuantity}
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;