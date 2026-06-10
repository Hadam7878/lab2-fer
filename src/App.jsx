import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import './App.css';
import Header from './Header';
import Footer from './Footer';
import ProductList from './List';
function App() {
  return (
    <div className="App">
      <Header />

      <main className="main-content p-3">

        <div id="promotionCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#promotionCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#promotionCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#promotionCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>

         
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/thoitrang1.jpg" className="d-block w-100" alt="Promotion 1" style={{maxHeight: '400px', objectFit:'cover'}} />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
                <h5>Summer Blockbuster Sale</h5>
                <p>Get 20% off all movie tickets this summer!</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/thoitrang2.jpg" className="d-block w-100" alt="Promotion 2" style={{maxHeight: '400px', objectFit:'cover'}} />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
                <h5>Family Movie Week</h5>
                <p>Special family discounts available from Monday to Friday.</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/thoitrang3.jpg" className="d-block w-100" alt="Promotion 3" style={{maxHeight: '400px', objectFit:'cover'}} />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
                <h5>Late Night Shows</h5>
                <p>Enjoy your favorite movies with a late-night special offer!</p>
              </div>
            </div>
          </div>

          
          <button className="carousel-control-prev" type="button" data-bs-target="#promotionCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#promotionCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
<ProductList />   
      </main>

      <Footer />
    </div>
  );
}

export default App;