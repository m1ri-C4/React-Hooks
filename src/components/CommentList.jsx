
import { ListGroup, Button } from "react-bootstrap";

function CommentList({ comments, deleteComment }) {
    return (
        <ListGroup>
            {comments.length === 0 ? (
                <p>Non ci sono ancora recensioni</p>
            ) : (
                comments.map((item) => (
                    <ListGroup.Item key={item._id}>
                        <div className="d-flex align-items-center gap-2">

                            <span className="bg-warning text-dark rounded px-2 py-1 fw-bold">
                                {item.rate}
                            </span>

                            <p className="mb-0 text-break">
                                {item.comment}
                            </p>

                            <Button
                                variant="outline-danger"
                                size="sm"
                                className="ms-auto flex-shrink-0"
                                onClick={() => deleteComment(item._id)}
                            >
                                Elimina
                            </Button>

                        </div>
                    </ListGroup.Item>
                ))
            )}
        </ListGroup>
    );
}

export default CommentList;
