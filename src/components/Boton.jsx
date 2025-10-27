/* src/components/Boton.jsx */
import Button from 'react-bootstrap/Button';
const Boton = ({colorButton, textButton}) => {
return (
<><Button variant={colorButton} style={{ width: '100%', padding: '5px 20px' }}>{textButton}</Button>
</>
);
};
export default Boton;
