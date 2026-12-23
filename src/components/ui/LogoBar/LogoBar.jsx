import React from "react";
import "./LogoBar.scss";
import { Box, Button, Container, Grid } from "@mui/material";
import Btn from "../../actions/Button/Btn";
import { HAMMENU, Logo } from "../../../assets";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { display } from "@splidejs/splide/src/js/utils";

const LogoBar = () => {
  const [contactBtn, setContactBtn] = useState(false);

  const { pathname } = useLocation();

  console.log("homepath", pathname);

  const handleContactBtn = () => {
    setContactBtn((prev) => !prev);
  };

  return (
    <>
      <div className="logobar">
        <Container maxWidth={"xl"}>
          <Grid container justifyContent={"space-between"}>
            <Grid item>
              <div className="posrel">
                <Btn className="" click={handleContactBtn} rest={"posrel z100"}>
                  Contact Us
                </Btn>

                {contactBtn ? (
                  <div className="contact_subview posab lblue">
                    <div>
                      <a href="tel:+918003099938">+91 8003099938</a>
                    </div>
                    <div>
                      <a href="tel:+91829215013">+91 9829215013</a>
                    </div>
                    <div>
                      <a href="mailto:ems_talwandi@rediffmail.com">
                        ems_talwandi@rediffmail.com
                      </a>
                    </div>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </Grid>
            <Grid item className="mdn">
              {pathname === "/" ? (
                ""
              ) : (
                <>
                  <Link to={"/"}>
                    <Btn>Home</Btn>
                  </Link>
                </>
              )}
            </Grid>
          </Grid>

          <Grid container justifyContent={"center"}>
            <Grid item>
              <div className="">
                <Link to={"/"}>
                  <img src={Logo} alt="" className="logobar_logo" />
                </Link>
              </div>
            </Grid>
          </Grid>
        </Container>
      </div>
    </>
  );
};

export default LogoBar;
