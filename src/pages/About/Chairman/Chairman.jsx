import React from "react";
import "./Chairman.scss";
import { DirectorIntro, PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { ChairmanContent } from "../../../content/EmmanuelContent";

const Chairman = () => {
  return (
    <Base>
      <PageTitle title={"CHAIRMAN’S VISION"} width="40%" />
      <div className="Chairman p2">
        <div className="headmargin"></div>
        <Container maxWidth="lg">
          <div className="quote tac">{ChairmanContent.quote()}</div>

          <DirectorIntro
            img={ChairmanContent.Img}
            text={ChairmanContent.Intro()}
          />

          <div className="Chairman_message">{ChairmanContent.Message()}</div>
        </Container>

        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default Chairman;
