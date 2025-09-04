import React from 'react'
import { Dropdown } from "react-bootstrap";

export default function DropdownExample() {
  return (
    <div className="d-flex justify-content-center mt-5">
      <Dropdown>
        <Dropdown.Toggle variant="primary" id="dropdown-basic">
          Chọn tùy chọn
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">Tùy chọn 1</Dropdown.Item>
          <Dropdown.Item href="#/action-2">Tùy chọn 2</Dropdown.Item>
          <Dropdown.Item href="#/action-3">Tùy chọn 3</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  )
}
