import "./AasthaTest.scss";

import { Base } from "../../Templates";
import Grid from "@mui/material/Grid";
import { Container } from "@mui/material";

export const AasthaTest = () => {
  return (
    <>
      <Base>
        <Container maxWidth={"md"}>
          <Grid container justifyContent={"space-between"}>
            <Grid lg={2} md={6}>
              <h2>hello</h2>
            </Grid>
            <Grid lg={2}>
              <h2>hello</h2>
            </Grid>
            <Grid lg={2}>
              <h2>hello</h2>
            </Grid>
          </Grid>
        </Container>
      </Base>
    </>
  );
};
