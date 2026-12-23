import React from "react";
import "./Infrastructure.scss";
import { PageTitle } from "../../../components/ui";
import { InfraContent } from "../../../content/EmmanuelContent";
import Container from "@mui/material/Container";
import { Base } from "../../../Templates";
import { INF_COR_LEFT, INF_COR_RIGHT } from "../../../assets";
import { Box, Stack } from "@mui/material";

const Infrastructure = () => {
  console.log();

  return (
    <Base>
      <PageTitle title={"INFRASTRUCTURE"} />

      <div className="Infrastructure p2">
        <Container maxWidth="lg">
          {Object.values(InfraContent).map((item, i) => (
            <>
              <div id={`${item.id}`}>
                <Box sx={{ padding: 1 }}></Box>
                <div className="Infrastructure_box posrel mbn1">
                  <div
                    className={`Infrastructure_box-title ${
                      i % 2 === 0 ? "title_left" : "title_right"
                    } posab`}
                  >
                    <h4>{item.title}</h4>
                  </div>

                  <div className="Infrastructure_box-content fl sc_bg-lg">
                    {item.Message(i)}
                  </div>

                  {i % 2 === 0 ? (
                    <div className="corner posab bl_cor ">
                      <img src={INF_COR_LEFT} alt="" className="infra_cor" />
                    </div>
                  ) : (
                    <div
                      className={`corner posab ${i === 7 ? "dn" : "br_cor"} `}
                    >
                      <img src={INF_COR_RIGHT} alt="" className="infra_cor" />
                    </div>
                  )}
                </div>
              </div>
            </>
          ))}
        </Container>
      </div>
    </Base>
  );
};

export default Infrastructure;
