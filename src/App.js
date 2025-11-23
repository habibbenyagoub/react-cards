import logo from './logo.svg';
import './App.css';

import {  Alert , } from 'react-bootstrap'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';


import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';



function App() {
  return (
    <>
    {/*  container is a bootstrap built classes so you need to choose classname names different so 
    the css rules don't compete */}
    <div className="App">
      <Navbar bg="dark" data-bs-theme="dark">
        <Container className="my-container">
          <Navbar.Brand href="#home" className='NavbarBrand '>Navbar</Navbar.Brand>
          {/* <Nav className="me-auto" > when i have wriitten that . in the css i have write the rules of the container and i have write display flex justfiy ontent and 
          space between but unfortunaltely nothing work despte adding !import which makes me question . so the result hat i have an assumption 
          i was thinnk that the parent css rules always  prirized over the css rules of children or just  applied before them 
          as i deubbg i have discover that in the flexbox this is false the children rules can overide their parent rules which 
          will cause a complte layout collapse when i write   <Nav className="me-auto" > the me-atuto actually have margin-right  : auto which mean take all the frespace  element-meauto element--------------end of the page
          all the margin in th epage is now the margin of the element whch break the other rules i will call it " children 9elet torbia "   */}
          <Nav className="helllo">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    <Container className="mycont">
      <Row className="my-heading">
        <Col>
            <h1 className="headhead">Tasty Moments</h1>
            <h3 className="headheadhead">delicious stories from around the world</h3>
        </Col>
      </Row>
      <Row className="my-cards">
        <Col>
          <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src="https://worldday.de/wp-content/uploads/2024/04/Pasta-Rezepte-1024x585.jpg" />
              <Card.Body>
                <Card.Title>Pasta</Card.Title>
                <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
                </Card.Text>
                <Button variant="primary">give it a try</Button>
              </Card.Body>
            </Card>
        </Col>
                <Col>
          <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src="https://t4.ftcdn.net/jpg/05/71/64/57/360_F_571645716_FIR2SvwBbv9Kx2zFMr7yq4pXTUclZb8E.jpg" className="burgze" />
              <Card.Body>
                <Card.Title>Burger</Card.Title>
                <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
                </Card.Text>
                <Button variant="primary">give it a try</Button>
              </Card.Body>
            </Card>
        </Col>
                <Col>
          <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src="https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2020/01/1200/675/Salad-iStock.jpg?ve=1&tl=1" />
              <Card.Body>
                <Card.Title>Salad</Card.Title>
                <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
                </Card.Text>
                <Button variant="primary">give it a try</Button>
              </Card.Body>
            </Card>
        </Col>
        
      </Row>
      <Row className="its-footer">
        <Col><h4 className="h4"> ¤ 2025 Tasty Moments . All rights reserved.</h4></Col>
      </Row>
    </Container>



      <header className="App-header">


       

      </header>
    </div>
    </>
  );
}

export default App;
// things seems to be cool here but there is a problem of wether the
//i can modify or changes the bootstrap elments 
//but yeah i can do it with inline style or creating a css style 
//which will overide the bootstrap  style 