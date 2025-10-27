/* App.jsx */
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css"; //
import MyCard from "./components/MyCard";
function App() {
  return (
    <>
      <h1> Adopta un perrito </h1>
      <br />
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'nowrap' }}>
        <MyCard
          image="https://placedog.net/1000?id=5"
          title="Bartolo"
          description="LLeno de energia y listo para jugar.¡Dale a Bartolo el hogar amoroso que se merece!"
          colorButton="success"
          
          
          textButton="Husky"
        />
        <MyCard
          image="https://placedog.net/1000?id=205"
          title="Messi"
          description="Es jugueton, amigable y se lleva bien con los niños y otros animales.¡Haz de Messi parte de tuy familia hoy mismo!"
          colorButton="primary"
          textButton="Bobtail"
        />
        <MyCard
          image="https://placedog.net/1000?id=248"
          title="Gohan"
          description="Un perro de tamaño mediano con un corazon gigante.Hazte amigo de Gohan y experimenta un amor incondicional!"
          colorButton="danger"
          textButton="Shar Pei"
        />
        <MyCard
          image="https://placedog.net/1000?id=49"
          title="Princesa"
          description="Es una compañera leal y cariñosa que adora los mimos y los abrazos.¡Ayuda a Princesa a encontrar su final feliz!"
          colorButton="warning"
          text-primary
          textButton="Beagle"
        />
      </div>
    </>
  );
}
export default App;
