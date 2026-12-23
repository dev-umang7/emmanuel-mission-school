import React from "react";
import "./DocSearch.scss";
import { Container } from "@mui/material";
import Btn from "../../actions/Button/Btn";

const DocSearch = ({ inputbox = "TC" }) => {
  if (inputbox === "TC") {
    return (
      <div className="DocSearch">
        <Container maxWidth="lg">
          <div className="DocSearch_box ">
            <div className="DocSearch-input">
              <select name="" id="" className="instyle w100">
                <option value="2021">2021</option>
                <option value="2021">2022</option>
                <option value="2021">2023</option>
              </select>
            </div>

            <div className="DocSearch-input">
              <input
                type="text"
                name=""
                id=""
                className="instyle"
                placeholder="Enter Scholar No."
              />
            </div>
            <div className="DocSearch-input flx jcc">
              <Btn>Search TC</Btn>
            </div>
          </div>

          <div className="TC_result flx jcc">
            <p>No TC Found ! </p>
          </div>
        </Container>
      </div>
    );
  } else if (inputbox === "RESULT") {
    return (
      <div className="DocSearch">
        <Container maxWidth="lg">
          <div className="DocSearch_box ">
            <div className="DocSearch-input">
              <input
                type="text"
                name=""
                id=""
                className="instyle"
                placeholder="Enter Unique ID."
              />
            </div>
            <div className="DocSearch-input flx jcc">
              <Btn>Show Results</Btn>
            </div>
          </div>

          <div className="TC_result flx jcc">
            <p>No Result Found ! </p>
          </div>
        </Container>
      </div>
    );
  }
};

export default DocSearch;
