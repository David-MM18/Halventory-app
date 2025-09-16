import React from "react";

const AddRole = () => {
  return (
    <div>
      <h2>Agregar Rol</h2>
      <form>
        <div>
          <label>Nombre del Rol:</label>
          <input type="text" />
        </div>
        <div>
          <label>Descripción:</label>
          <textarea></textarea>
        </div>
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
};

export default AddRole;
