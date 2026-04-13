import Header from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/Aboutt";
import Product from "./components/Product";
import Footer from "./components/Footer";
import first from "./assets/first.png"
import second from "./assets/second.png"
import third from "./assets/third.png"  

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />

      <Product
        title="Product 1"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, "
        image={first}
      />

      <Product
        title="Product 2"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, "
        image={second}
        reverse
      />

      <Product
        title="Product 3"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, "
        image={third}
      />

      <Footer />
    </>
  );
}

export default App;