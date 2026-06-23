
import Card from "./component/card.jsx";
import Navbar from "./component/Navbar.jsx";

function App() {
  return (
    <>
      <Navbar />

      <div className="card-container">
        <Card
          imageUrl="https://images-eu.ssl-images-amazon.com/images/I/81DixAOClWL._AC_UL165_SR165,165_.jpg"
          productname="Natural Dried Flower for Vase | Botanical Bliss Bunch Eco-Friendly Dry Flowers for Home Decoration, Office, Bedroom, Table Decor and Art Craft Items Corner (Without Vase Pot)"
          review="71"
          price="799.00"
          deliverydate="Sunday, June 28"
        />

        <Card
          imageUrl="https://images-eu.ssl-images-amazon.com/images/I/61NA2BGm89L._AC_UL165_SR165,165_.jpg"
          productname="PUREZENTO Unique White Ceramic Donut Vase 8.5 & 5.7 Inch - Set of 2 | Decorative Donut Vase for Dried Flowers & Pampas Grass | Vases for Modern Home Decor, Living Room, Office Decor Ideas"
          review="530"
          price="544.00"
          deliverydate="Thursday, June 25"
        />

        <Card
          imageUrl="https://images-eu.ssl-images-amazon.com/images/I/71KjiD0EjjL._AC_UL165_SR165,165_.jpg"
          productname="TIED RIBBONS Silk Pack of 4 Fluffy Pampas Grass Artificial Flower(Brown,45.7 Cm) for Decoration Vase Pot Home Decor Farmhouse Bedroom Living Room Table Corner Wedding Birthday Decorative Items"
          review="434"
          price="399.00"
          deliverydate="Thursday, June 25"
        />

        <Card
          imageUrl="https://images-eu.ssl-images-amazon.com/images/I/71G21cmf1lL._AC_UL165_SR165,165_.jpg"
          productname="White Sola Fancy Flower 8 cm On Stem (10 Sticks) |Natural Dried Flower |Eco-Friendly Flowers for Home,Office,Bedroom,Table Decoration and Craft Items Corner (Without Vase Pot)"
          review="86"
          price="700.00"
          deliverydate="Sunday, June 28"
        />

        <Card
          imageUrl="https://m.media-amazon.com/images/I/71bY8nwiJpL._SX425_.jpg"
          productname="Craftribal Inverted U Shape Ceramic Minimalist Aesthetic Flower Vase | Pampas Grass Vase | Ceramic Vase | Home Decor Centrepiece | Vase for Home Decor | Matte Finish, 10 inches (White)"
          review="161"
          price="659.00"
          deliverydate="Friday, June 26"
        />

        <Card
          imageUrl="https://images-eu.ssl-images-amazon.com/images/I/618wvqfLR-L._AC_UL165_SR165,165_.jpg"
          productname="SATYAM KRAFT 3 Sticks Artificial Cherry Blossom Flower Bouquet Sticks for Home Decoration Setup for Home Decor, Bedroom, Living Room, Table, Office, Pooja, Wedding Decor (Without Vase, Fabric)"
          review="330"
          price="449.00"
          deliverydate="Friday, June 26"
        />
      </div>
    </>
  );
}

export default App;