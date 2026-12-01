import React, { useState, useEffect } from 'react';
import { ReactComponent as Drag } from 'src/images/icons/common/drag.svg';
import { ReactComponent as Close } from 'src/images/icons/common/close.svg';

export default function TableRightDrawer({
  toggleDrawer,
  fieldFilter,
  selectedFieldFilter,
  handleSelectedFieldFilter,
  setDraggedFieldOrder,
  draggedFieldOrder,
}) {
  const getInitialOrderedFields = () => {
    const fieldMap = Object.fromEntries(
      fieldFilter.map(({ value, label }) => [value, label]),
    );

    const orderedFromSaved = draggedFieldOrder
      .filter((id) => fieldMap[id])
      .map((id) => ({ id, name: fieldMap[id] }));

    const remaining = fieldFilter
      .filter((f) => !draggedFieldOrder.includes(f.value))
      .map(({ value, label }) => ({ id: value, name: label }));

    return [...orderedFromSaved, ...remaining];
  };

  const [orderedFields, setOrderedFields] = useState(getInitialOrderedFields);

  useEffect(() => {
    setDraggedFieldOrder(
      orderedFields
        .filter(({ id }) => selectedFieldFilter.includes(id))
        .map(({ id }) => id),
    );
  }, [orderedFields, selectedFieldFilter, setDraggedFieldOrder]);

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData('draggedIndex', index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, dropIndex) => {
    const draggedIndex = parseInt(e.dataTransfer.getData('draggedIndex'), 10);
    if (draggedIndex === dropIndex) return;

    const updatedFields = [...orderedFields];
    const [draggedItem] = updatedFields.splice(draggedIndex, 1);
    updatedFields.splice(dropIndex, 0, draggedItem);

    setOrderedFields(updatedFields);
    updateDraggedFieldOrder(updatedFields);
  };

  const updateDraggedFieldOrder = (updatedFields) => {
    const updatedDraggedOrder = updatedFields
      .filter(({ id }) => selectedFieldFilter.includes(id))
      .map(({ id }) => id);
    setDraggedFieldOrder(updatedDraggedOrder);
  };

  const handleCheckboxChange = (e, id) => {
    handleSelectedFieldFilter(e, id);
  };

  const checkedFields = orderedFields.filter(({ id }) =>
    selectedFieldFilter.includes(id),
  );
  const uncheckedFields = orderedFields.filter(
    ({ id }) => !selectedFieldFilter.includes(id),
  );

  return (
    <div>
      <div className="organizer-header border-bottom div-space-between div-align-center">
        <span className="text-sm text-bold">Organizer</span>
        <button
          className="icon-btn-none"
          onClick={toggleDrawer(false)}
          aria-label="Close"
        >
          <Close className="icon-size-sm" />
        </button>
      </div>
      <div className="organizer-column-name div-flex-column rg-20">
        {checkedFields.map(({ id, name }, index) => (
          <div
            className="div-space-between"
            key={id}
            draggable
            onDragStart={(e) =>
              handleDragStart(e, orderedFields.indexOf(checkedFields[index]))
            }
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
          >
            <div className="div-flex-row cg-10">
              <input
                type="checkbox"
                className="checkbox-grey"
                checked={selectedFieldFilter.includes(id)}
                onChange={(e) => handleCheckboxChange(e, id)}
              />
              <span className="text-sm">{name}</span>
            </div>
            <Drag className="icon-size-lg" color="#DBDBDB" />
          </div>
        ))}
        {checkedFields.length > 0 && <div className="border-bottom" />}
        {uncheckedFields.map(({ id, name }) => (
          <div className="div-flex-row cg-10" key={id}>
            <input
              type="checkbox"
              className="checkbox-grey"
              checked={selectedFieldFilter.includes(id)}
              onChange={(e) => handleCheckboxChange(e, id)}
            />
            <span className="text-sm">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
