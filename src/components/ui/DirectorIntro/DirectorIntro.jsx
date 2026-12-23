import React from "react";
import "./DirectorIntro.scss";
import { Grid } from "@mui/material";

const DirectorIntro = ({ img, text }) => {
  return (
    <div className="DirectorIntro">
      <Grid
        container
        spacing={0}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Grid item lg={4}>
          <div className="DirectorIntro_img">
            <img src={img} alt="" className="w70" />
          </div>
        </Grid>
        <Grid item lg={8}>
          <div className="DirectorIntro_text blk">{text}</div>
        </Grid>
      </Grid>
    </div>
  );
};

export default DirectorIntro;
