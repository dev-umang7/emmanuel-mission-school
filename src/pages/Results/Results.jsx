import React from "react";
import "./Results.scss";
import { DocSearch, PageTitle } from "../../components/ui";
import { Base } from "../../Templates";

const Results = () => {
  return (
    <Base>
      <PageTitle title={"RESULTS"} />
      <div className="Results ">
        <div className="headmargin"></div>

        <DocSearch inputbox="RESULT" />

        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default Results;
