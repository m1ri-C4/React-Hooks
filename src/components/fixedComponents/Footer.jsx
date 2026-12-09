import { Container } from "react-bootstrap";

function Footer() {
    return (
        <Container fluid as='footer'
            className='bg-dark text-light text-center py-3 mt-4'
        >
            <p className='mb-0'>
                <strong>EPICODE</strong> - Copyright 2026
            </p>
        </Container>
    );
};

export default Footer; 