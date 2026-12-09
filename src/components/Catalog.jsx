import { useState } from "react";
import BookFilters from "./BookFilters";
import GetComment from "./GetComment";
import { Row, Col, Card } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

function Catalog() {

    const [order, setOrder] = useState("asc")
    const [query, setQuery] = useState("")
    const [maxPrice, setMaxPrice] = useState("all")
    const [selectedBook, setSelectedBook] = useState(null)

   const selectBook = (book) => setSelectedBook(book);


    {
        const textSearch = query.trim().toLowerCase();
        const searchedBooks = fantasy.filter((item) => item.title.toLowerCase().includes(textSearch));
        const filteredBooks = searchedBooks.filter((item) => {
            if (maxPrice === 'all') {
                return true;
            } else {
                return item.price <= Number(maxPrice);
            }
        });

        const price = filteredBooks.toSorted((a, b) => {
            if (order === 'asc') {
                return a.price - b.price;
            } else if (order === 'desc') {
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
                    order={order}
                    changeOrder={setOrder}

                    //search
                    query={query}
                    changeQuery={setQuery}

                    //select
                    maxPrice={maxPrice}
                    changeMaxPrice={setMaxPrice}
                />
                <p className="text-muted"> {price.length} libri trovati </p>

                <Row>
                    {/* Colonna dei libri */}
                    <Col xs={12} md={8}>
                        <Row className="g-4">
                            {price.map((book) => (
                                <Col key={book.asin} xs={12} sm={6} lg={4}>
                                    <Card
                                        className={`h-100 ${selectedBook?.asin === book.asin ? 'border-danger border-3' : ''}`}
                                        onClick={() => selectBook(book)}
                                        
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
                            <GetComment asin={selectedBook?.asin} />
                        </div>
                    </Col>
                </Row>

            </section>
        );
    }
}

export default Catalog;