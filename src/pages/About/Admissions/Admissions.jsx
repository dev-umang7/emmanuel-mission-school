import React from "react";
import "./Admissions.scss";
import { PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { AdmissionContent } from "../../../content/EmmanuelContent";

const Admissions = () => {
  return (
    <Base>
      <PageTitle title={"REQUIREMENTS FOR ADMISSION"} width="60%" />
      <div className="Admissions sc_bg-lg p2">
        <div className="headmargin"></div>
        <Container maxWidth="lg">
          <div className="Admissions_box">
            <div className="Admissions_text">{AdmissionContent.Message()}</div>
          </div>
        </Container>
        <div className="headmargin"></div>
      </div>
    </Base>
  );
};

export default Admissions;
