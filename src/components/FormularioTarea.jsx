import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import ListaTarea from "./ListaTarea";

const FormularioTarea = () => {
  return (
    <section className="container">
      <Form>
        <Form.Group
          className="mb-3 d-flex justify-content-between"
          controlId="formBasicEmail"
        >
          <Form.Control type="text" placeholder="Agregue una tarea" />
          <Button variant="primary" type="submit" className="ms-1">
            Agregar
          </Button>
        </Form.Group>
        <Form.Text className="text-danger">
          El campo de agregar una tarea no puede estar vacio
        </Form.Text>
      </Form>
      <ListaTarea></ListaTarea>
    </section>
  );
};

export default FormularioTarea;
