import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
function UsersCard({el}) {
  return (
    <div >
        <Card style={{ width: '18rem',  marginTop:"20px"}}>
      <Card.Header><h1>{el.name}</h1></Card.Header>
      <ListGroup variant="flush">
        <ListGroup.Item>{el.username}</ListGroup.Item>
        <ListGroup.Item>{el.Ing}</ListGroup.Item>
        <ListGroup.Item>{el.phone}</ListGroup.Item>
        <ListGroup.Item>{el.company.catchPhrase}</ListGroup.Item>
        <ListGroup.Item>{el.company.bs}</ListGroup.Item>
        <ListGroup.Item>{el.website}</ListGroup.Item>
      </ListGroup>
    </Card>
    </div>
  )
}

export default UsersCard