import { Component } from "react";
import BookFilters from "./BookFilters";
import GetComment from "./GetComment";
import { Row, Col, Card } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

class Catalog extends Component {
    state = {
        order: 'asc',
        query: '',
        maxPrice: 'all',

        selectedBook: null,
    };

    selectBook = (book) => { this.setState({ selectedBook: book }); };

    render() {
        const textSearch = this.state.query.trim().toLowerCase();
        const searchedBooks = fantasy.filter((item) => item.title.toLowerCase().includes(textSearch));
        const filteredBooks = searchedBooks.filter((item) => {
            if (this.state.maxPrice === 'all') {
                return true;
            } else {
                return item.price <= Number(this.state.maxPrice);
            }
        });

        const price = filteredBooks.toSorted((a, b) => {
            if (this.state.order === 'asc') {
                return a.price - b.price;
            } else if (this.state.order === 'desc') {
                return b.price - a.price;
            } else {
                return a.title.localeCompare(b.title);
            }
        }
        );
        return (
            <section className='mt-4'>
                <BookFilters
                    //button group
                    order={this.state.order}
                    changeOrder={(value) => this.setState({ order: value })}

                    //search
                    query={this.state.query}
                    changeQuery={(value) => this.setState({ query: value })}

                    //select
                    maxPrice={this.state.maxPrice}
                    changeMaxPrice={(value) => this.setState({ maxPrice: value })}
                />
                <p className="text-muted"> {price.length} libri trovati </p>

                <Row>
                    {/* Colonna dei libri */}
                    <Col xs={12} md={8}>
                        <Row className="g-4">
                            {price.map((book) => (
                                <Col key={book.asin} xs={12} sm={6} lg={4}>
                                    <Card
                                        className={`h-100 ${this.state.selectedBook?.asin === book.asin ? 'border-danger border-3' : ''}`}
                                        onClick={() => this.selectBook(book)}
                                    >
                                        <Card.Img
                                            variant="top"
                                            src={book.img}
                                            className="book-img"
                                        />
                                        <Card.Body>
                                            <Card.Title>{book.title}</Card.Title>
                                            <Card.Text>
                                                {euro.format(book.price)}
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Col>

                    {/* Colonna delle recensioni */}
                    <Col xs={12} md={4}>
                        <div className="sticky-top pt-3">
                            <GetComment asin={this.state.selectedBook?.asin} />
                        </div>
                    </Col>
                </Row>

            </section>
        );
    }
}

export default Catalog;