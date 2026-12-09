import { Component } from "react";
import { Form, Button, FormGroup } from "react-bootstrap";
import { APIURL, TOKEN } from "../data/api";

class PostComment extends Component {
    state = {
        comment: "",
        rate: "1",
        isLoading: false,
        fetchError: null,
    };

    handleSubmit = async (e) => {
        e.preventDefault();

        this.setState({ isLoading: true, fetchError: null });

        try {
            const newComment = {
                comment: this.state.comment,
                rate: this.state.rate,
                elementId: this.props.asin,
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
            this.setState({ comment: "", rate: "" });

            this.props.refresh();
        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    };



    render() {
        return (
            <Form onSubmit={this.handleSubmit}>
                <h4 className="mt-2">Aggiungi una recensione</h4>
                <Form.Group className="mb-3" controlId="comment">
                    <Form.Label>Recensione</Form.Label>
                    <Form.Control as="textarea"
                        rows={3}
                        value={this.state.comment}
                        onChange={(e) => this.setState({ comment: e.target.value })}
                        required />
                </Form.Group>

                <FormGroup className="mb-3" controlId="rate">
                    <Form.Label>Valutazione</Form.Label>
                    <Form.Select value={this.state.rate}
                        onChange={(e) => this.setState({ rate: e.target.value })}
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
                    disabled={this.state.isLoading}
                >
                    {this.state.isLoading ? "Invio in corso..." : "Invia recensione"}
                </Button>

            </Form>
        );
    }
}

export default PostComment;