import { Form, Row, Col, Button, ButtonGroup } from "react-bootstrap";

function BookFilters(props) {
    return (
        <section>
            <Row>
                <Col md={8}>
                    <Form.Group className='mb-2' controlId='query'>
                        <Form.Label>Cerca un libro</Form.Label>
                        <Form.Control
                            type="search"
                            placeholder="Titolo..."
                            value={props.query}
                            onChange={(e) => props.changeQuery(e.target.value)}
                        />
                    </Form.Group>
                </Col>
                <Col md={4}>
                    <Form.Group className='mb-2' controlId='maxPrice'>
                        <Form.Label>Prezzo massimo</Form.Label>
                        <Form.Select
                            value={props.maxPrice}
                            onChange={(e) => props.changeMaxPrice(e.target.value)}>
                            <option value="all">Tutti</option>
                            <option value="10">Fino a 10€</option>
                            <option value="15">Fino a 15€</option>
                            <option value="20">Fino a 20€</option>
                        </Form.Select>
                    </Form.Group>
                </Col>
            </Row>
            <ButtonGroup className='mb-3'>
                <Button
                    variant={props.order === 'alf' ? 'dark' : 'outline-dark'}
                    onClick={() => props.changeOrder('alf')}
                > Titolo
                </Button>
                <Button
                    variant={props.order === 'asc' ? 'dark' : 'outline-dark'}
                    onClick={() => props.changeOrder('asc')}
                > Prezzo ↑
                </Button>
                <Button
                    variant={props.order === 'desc' ? 'dark' : 'outline-dark'}
                    onClick={() => props.changeOrder('desc')}
                > Prezzo ↓
                </Button>
            </ButtonGroup>
        </section>
    );
}

export default BookFilters;