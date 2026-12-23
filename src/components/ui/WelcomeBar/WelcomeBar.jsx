import React from "react";
import "./WelcomeBar.scss";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

const WelcomeBar = () => {
  return (
    <div className="welcomebar bg-lblue">
      <Container maxWidth="lg">
        <Grid
          container
          spacing={0}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Grid item>
            <p className="fw700 tac">
              Welcome to Emmanuel Mission School, a vibrant world where every
              student is valued as a beacon of potential. <br />
              Our commitment to tailored attention, interactive learning, and
              innovative education.
            </p>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default WelcomeBar;
