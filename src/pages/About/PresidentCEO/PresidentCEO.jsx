import React from "react";
import "./PresidentCEO.scss";
import { DirectorIntro, PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { PresidentContent } from "../../../content/EmmanuelContent";

const PresidentCEO = () => {
  return (
    <Base>
      <PageTitle title={"President & CEO Message"} width="40%" />
      <div className="PresidentCEO p2">
        <div className="headmargin"></div>
        <Container maxWidth="lg">
          <DirectorIntro
            img={PresidentContent.Img}
            text={PresidentContent.Intro()}
          />

          <div className="PresidentCEO_message">
            {PresidentContent.Message()}
          </div>
        </Container>

        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default PresidentCEO;
