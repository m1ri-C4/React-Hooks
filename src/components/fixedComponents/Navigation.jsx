import { Container, Navbar, Nav } from "react-bootstrap";

function Navigation() {
    return (
        <Navbar expand='md' className='bg-dark' data-bs-theme='dark'>
            <Container>
                <Navbar.Brand href='#home'>EpiBooks</Navbar.Brand>
                <Navbar.Toggle aria-controls='basic-navbar-nav' />
                <Navbar.Collapse id='basic-navbar-nav'>
                    <Nav className='me-auto'>
                        <Nav.Link href='#home'>Home</Nav.Link>
                        <Nav.Link href='#about'>About</Nav.Link>
                        <Nav.Link href='#browse'>Browse</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;