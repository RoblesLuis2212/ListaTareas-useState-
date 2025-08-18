import React from "react";
import { ListGroup, Button } from "react-bootstrap";

const ListaTarea = () => {
  return (
    <ListGroup>
      <ListGroup.Item className="d-flex justify-content-between">
        Deberia ir a comprar pan <Button variant="secondary">❌</Button>
      </ListGroup.Item>
    </ListGroup>
  );
};

export default ListaTarea;
