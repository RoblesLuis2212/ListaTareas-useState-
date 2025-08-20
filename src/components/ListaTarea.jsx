import React from "react";
import { ListGroup, Button } from "react-bootstrap";
import ItemTarea from "./ItemTarea";

const ListaTarea = (props) => {
  return (
    <ListGroup className="mt-5">
      {props.tarea.map((tarea, indice) => (
        <ItemTarea key={indice} tarea={tarea} borrarTarea={props.borrarTarea} />
      ))}
    </ListGroup>
  );
};

export default ListaTarea;
