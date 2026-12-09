import { useState, useEffect } from "react";
import { APIURL, TOKEN } from "../data/api";
import { Spinner, Alert } from "react-bootstrap";
import CommentList from "./CommentList";
import PostComment from "./PostComment";

function GetComment({ asin }) {

    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [fetchError, setFetchError] = useState(null);

    const getComments = async () => {
        setComments([]);
        setIsLoading(true);
        setFetchError(null);

        try {
            const response = await fetch(APIURL + asin, {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            setComments(data);

        } catch (err) {
            setFetchError(err.message);
        } finally {
            setIsLoading(false);
        }
    }

    const deleteComment = async (id) => {
        try {
            const response = await fetch(APIURL + id, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${TOKEN}` },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            setComments((prev) => prev.filter((item) => item._id !== id));

        } catch (err) {
            setFetchError(err.message);
        }
    };

    useEffect(() => {
        if (asin) {
            getComments();
        }
    }, [asin]);

    {
        if (!asin) {
            return (
                <Alert variant="secondary">
                    Seleziona un libro per visualizzare le recensioni.
                </Alert>
            );
        }
        return (
            <div>
                <h4>Recensioni</h4>

                {isLoading && (<Spinner animation="border" variant="primary" />)} {/*se il caricamento è in corso, mostra lo spinner*/}

                {fetchError && (<Alert variant="danger"> {fetchError}</Alert>)} {/*se è presente un errore, mostra l'alert*/}

                {!isLoading && !fetchError && (<CommentList comments={comments} deleteComment={deleteComment} />)} {/*se il caricamento è terminato e non ci sono errori, mostra la lista delle recensioni */}

                <PostComment key={asin} asin={asin} refresh={getComments} />
            </div>
        );
    }
}

export default GetComment;