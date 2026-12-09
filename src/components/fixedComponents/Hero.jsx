import { Container, Col, Row } from "react-bootstrap";

function Hero() {
    return (
        <div  className='bg-body-secondary text-dark text-center py-3 my-2' >
            <Col>
                <Row>
                    <h1>Benvenuti in EpiBooks</h1>
                </Row>
                <Row>
                    <p className='text-muted'>il catalogo dei libri fantasy</p>
                </Row>
            </Col>
        </div>
    );
};

export default Hero; 