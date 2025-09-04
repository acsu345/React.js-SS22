import React from 'react'
import { FormControl, InputGroup } from 'react-bootstrap'

export default function Input() {
  return (
    <div>
    <InputGroup size='sm' className='mb-3'>
    <FormControl aria-label='Small' placeholder='Input cỡ nhỏ'/>
    </InputGroup>
    <InputGroup  className='mb-3' >
    <FormControl aria-label='Default' placeholder='Input cỡ vừa'/>
    </InputGroup>
    <InputGroup size='lg' className='mb-3'>
    <FormControl aria-label='Large' placeholder='Input cỡ lớn'/>
    </InputGroup>
    </div>
  )
}
