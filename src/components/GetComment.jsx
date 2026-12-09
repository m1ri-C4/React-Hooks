import { Component } from "react";
import { APIURL, TOKEN } from "../data/api";
import { Spinner, Alert } from "react-bootstrap";
import CommentList from "./CommentList";
import PostComment from "./PostComment";

class GetComment extends Component {
    state = {
        comments: [],
        isLoading: false,
        fetchError: null,
    };

    getComments = async () => {
        this.setState({ comments: [], isLoading: true, fetchError: null });

        try {
            const response = await fetch(APIURL + this.props.asin, {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            this.setState({ comments: data });

        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    }

    deleteComment = async (id) => {
        try {
            const response = await fetch(APIURL + id, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${TOKEN}` },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            this.setState((prevState) => ({
                comments: prevState.comments.filter((item) => item._id !== id)
            }));

        } catch (err) {
            this.setState({ fetchError: err.message });
        }
    };

    componentDidMount() {
        if (this.props.asin) {
            this.getComments();
        }
    }

    componentDidUpdate(prevProps) {
        if (
            prevProps.asin !== this.props.asin &&
            this.props.asin
        ) {
            this.getComments();
        }
    }

    render() {
        if (!this.props.asin) {
            return (
                <Alert variant="secondary">
                    Seleziona un libro per visualizzare le recensioni.
                </Alert>
            );
        }
        return (
            <div>
                <h4>Recensioni</h4>

                {this.state.isLoading && (<Spinner animation="border" variant="primary" />)} {/*se il caricamento è in corso, mostra lo spinner*/}

                {this.state.fetchError && (<Alert variant="danger"> {this.state.fetchError}</Alert>)} {/*se è presente un errore, mostra l'alert*/}

                {!this.state.isLoading && !this.state.fetchError && (<CommentList comments={this.state.comments} deleteComment={this.deleteComment} />)} {/*se il caricamento è terminato e non ci sono errori, mostra la lista delle recensioni */}

                <PostComment key={this.props.asin} asin={this.props.asin} refresh={this.getComments} />
            </div>
        );
    }
}

export default GetComment;