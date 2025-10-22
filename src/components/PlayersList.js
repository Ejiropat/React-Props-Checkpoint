import React from 'react';
import { Row, Container } from 'react-bootstrap';
import Player from './Player';
import players from '../players';

const PlayersList = () => {
  return (
    <Container>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;