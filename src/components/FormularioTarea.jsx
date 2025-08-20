import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import ListaTarea from "./ListaTarea";
import { useForm } from "react-hook-form";

const FormularioTarea = () => {
  //Logica del componente
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [tareas, setTarea] = useState([]);

  const postValidacion = (data) => {
    setTarea([...tareas, data.tarea]);
    reset();
  };

  const borrarTarea = (nombreTarea) => {
    const tareaFiltrada = tareas.filter(
      (itemTarea) => itemTarea != nombreTarea
    );
    setTarea(tareaFiltrada);
  };

  return (
    //Maquetado del componente
    <section className="container">
      <Form onSubmit={handleSubmit(postValidacion)}>
        <Form.Group
          className="mb-3 d-flex justify-content-between"
          controlId="formBasicEmail"
        >
          <Form.Control
            type="text"
            placeholder="Agregue una tarea"
            {...register("tarea", {
              required: "La tarea es un dato obligatorio",
              minLength: {
                value: 2,
                message: "La tarea debe contener al menos 2 caracteres",
              },
              maxLength: {
                value: 50,
                message: "La tarea debe contener como maximo 50 caracteres",
              },
            })}
          />
          <Button variant="primary" type="submit" className="ms-1">
            Agregar
          </Button>
        </Form.Group>
        <Form.Text className="text-danger">{errors.tarea?.message}</Form.Text>
      </Form>
      <ListaTarea tarea={tareas} borrarTarea={borrarTarea}></ListaTarea>
    </section>
  );
};

export default FormularioTarea;
