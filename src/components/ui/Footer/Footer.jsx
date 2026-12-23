import { Container, Grid } from "@mui/material";
import "./Footer.scss";
import React from "react";
import {
  FOOT_CALL,
  FOOT_EMAIL,
  FOOT_LOC,
  FooterLogo,
  FULL_SCHOOL,
  IA,
  Logo,
} from "../../../assets";

const FooterInfo = ({ icon, text }) => {
  return (
    <Grid item lg={3}>
      <div className="footer_info ">
        <div className="flx aic ">
          <img src={icon} alt="" className="footer_info-icon" />
          <p className="fw700 footer_info-text ">{text}</p>
        </div>
      </div>
    </Grid>
  );
};

const Footer = () => {
  return (
    <div className="footer posrel">
      <Container maxWidth={"xl"}>
        <Grid
          container
          className="ptb1"
          justifyContent={""}
          alignItems={"start"}
        >
          <Grid item lg={3} sm={12} xs={12}>
            <div className="footer_logo ">
              <div className="flx aic jcc ">
                <img src={FooterLogo} alt="" className="footer_logo-img" />
              </div>
            </div>
          </Grid>

          <FooterInfo
            icon={FOOT_LOC}
            text={
              <a
                className="tdn blk fw600"
                href="https://www.google.com/maps/place/Emmanuel+Mission+School/@25.152347,75.843094,17z/data=!4m12!1m5!3m4!2zMjXCsDA5JzA4LjUiTiA3NcKwNTAnMzUuMSJF!8m2!3d25.152347!4d75.843094!3m5!1s0x396f84dac7d54f2b:0x4221c48dc3085bed!8m2!3d25.1521335!4d75.8425575!16s%2Fg%2F1q5bm301l?entry=ttu&g_ep=EgoyMDI0MTAwMi4xIKXMDSoASAFQAw%3D%3D"
              >
                <p>C-Sector, Talwandi, Kota (Rajasthan) 324005</p>
              </a>
            }
          />
          <FooterInfo
            icon={FOOT_CALL}
            text={
              <p>
                <a href="tel:+918003099938" className="blk fw700">
                  8003099938
                </a>{" "}
                <br />{" "}
                <a href="tel:+919829215013" className="blk fw700">
                  9829215013
                </a>
              </p>
            }
          />
          <FooterInfo
            icon={FOOT_EMAIL}
            text={
              <p>
                <a
                  href="mailto:ems_talwandi@rediffmail.com"
                  className="blk fw700"
                >
                  ems_talwandi@
                  <br />
                  rediffmail.com
                </a>
              </p>
            }
          />
        </Grid>
      </Container>

      <div className="footer_bottom">
        <Container maxWidth="lg">
          <div className="tac">
            <p className="p0 m0">
              Copyright Emmanuel Mission School, Talwandi, Kota
            </p>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Footer;
