import React from "react";
import "./TC.scss";
import { Btn, DocSearch, PageTitle } from "../../components/ui";
import { Base } from "../../Templates";
import Container from "@mui/material/Container";

const TC = () => {
  return (
    <Base>
      <PageTitle title={"TC ISSUED"} />
      <div className="TC ">
        <div className="headmargin"></div>

        <DocSearch />

        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default TC;
