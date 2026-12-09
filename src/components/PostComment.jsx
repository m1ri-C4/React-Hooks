import { useState } from "react";
import { Form, Button, FormGroup } from "react-bootstrap";
import { APIURL, TOKEN } from "../data/api";

function PostComment({ asin, refresh }) {

    const [comment, setComment] = useState("");
    const [rate, setRate] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [fetchError, setFetchError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);
        setFetchError(null);

        try {
            const newComment = {
                comment,
                rate,
                elementId: asin,
            };

            const response = await fetch(APIURL, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newComment),
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const save = await response.json();
            console.log(save);
            setComment("");
            setRate("");

            refresh();
        } catch (err) {
            setFetchError(err.message);
        } finally {
            setIsLoading(false);
        }
    };



    {
        return (
            <Form onSubmit={handleSubmit}>
                <h4 className="mt-2">Aggiungi una recensione</h4>
                <Form.Group className="mb-3" controlId="comment">
                    <Form.Label>Recensione</Form.Label>
                    <Form.Control as="textarea"
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required />
                </Form.Group>

                <FormGroup className="mb-3" controlId="rate">
                    <Form.Label>Valutazione</Form.Label>
                    <Form.Select value={rate}
                        onChange={(e) => setRate(e.target.value)}
                        required>
                        <option value="">Seleziona una valutazione</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </FormGroup>

                <Button
                    variant="primary"
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? "Invio in corso..." : "Invia recensione"}
                </Button>

            </Form>
        );
    }
}

export default PostComment;