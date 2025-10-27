/* src/components/MyCard.jsx */
import Card from 'react-bootstrap/Card';
import Boton from './Boton';
const MyCard = ({image, title, description, colorButton, textButton}) => {
return (
<>
<Card style={{ width: "18rem" }}>
<Card.Img 
  variant="top" 
  src={image} 
  style={{ 
    height: "200px", 
    objectFit: "cover",
    width: "100%" 
  }} 
/>
<Card.Body>
<Card.Title>{title}</Card.Title>
<Card.Text>{description}</Card.Text>
<Boton colorButton={colorButton} textButton={textButton} />
</Card.Body>
</Card>
</>
);
};
export default MyCard;