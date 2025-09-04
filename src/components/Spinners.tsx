import React from 'react'
import { Spinner } from "react-bootstrap";
export default function Spinners() {
  return (
    <div>
        <div className="d-flex flex-column align-items-center gap-3 mt-5">
      <Spinner animation="border" variant="primary" />
      <Spinner animation="border" variant="secondary" />
      <Spinner animation="border" variant="success" />
    </div>
    </div>
  )
}
