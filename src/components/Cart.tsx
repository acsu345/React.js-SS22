import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";

interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "MacBook Air 2018",
    description: "The reason I am selling the machine is because it is too much power for what I need",
    price: "30.000.000 đ",
    image: "https://tse4.mm.bing.net/th/id/OIP.7qR3rCB_iKCCPzUUmHwx8gHaE7?pid=Api&P=0&h=180",
  },
  {
    id: 2,
    title: "MacBook Pro 2019",
    description: "The reason I am selling the machine is because it is too much power for what I need.",
    price: "30.000.000 đ",
    image: "https://tse3.mm.bing.net/th/id/OIP.mUGvkpRjwH77T7ZRI4_v4wHaFj?pid=Api&P=0&h=180",
  },
];

export default function Cart() {
  return (
    <Row className="m-4">
      {products.map((product) => (
        <Col md={6} lg={4} key={product.id} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Img variant="top" src={product.image} style={{ height: "200px", objectFit: "cover" }} />
            <Card.Body className="d-flex flex-column">
              <Card.Title>{product.title}</Card.Title>
              <Card.Text style={{ flexGrow: 1 }}>{product.description}</Card.Text>
              <div className="d-flex justify-content-between align-items-center">
                <Button variant="primary">Xem chi tiết</Button>
                <span className="fw-bold">{product.price}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
