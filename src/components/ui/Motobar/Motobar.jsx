import React from "react";
import "./Motobar.scss";
import { Container, Grid } from "@mui/material";

const Motobar = () => {
  return (
    <div className="motobar">
      <Container maxWidth={"xl"}>
        <Grid container justifyContent={"space-evenly"} alignItems={"center"}>
          <Grid item>
            <h2>EXPLORE</h2>
          </Grid>
          <Grid>
            <div className="motobar_dot"></div>
          </Grid>
          <Grid item>
            <h2>EXHIBIT</h2>
          </Grid>
          <Grid>
            <div className="motobar_dot"></div>
          </Grid>
          <Grid item>
            <h2>EXCEL</h2>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default Motobar;
