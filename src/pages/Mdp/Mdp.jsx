import React, { useEffect, useState } from "react";
import "./Mdp.scss";
import { Btn, PageTitle } from "../../components/ui";
import { Base } from "../../Templates";
import Container from "@mui/material/Container";
import { MDPData } from "../../api/Mdp";
import { Grid, TableHead } from "@mui/material";
import { Link } from "react-router-dom";
import { blue } from "@mui/material/colors";

const Mdp = () => {

  const [MdpData, setMdpData] = useState([]);

  const fetchit = async () => {
    try {

      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/mdp?_embed&per_page=20"
      );
      let allMdp = await fetchNew.json();

      console.log(allMdp);

      // Step 2: Fetch all "details_url" in parallel  
      let detailsPromises = allMdp.map(post =>
        fetch(`https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${post.acf.mdp_file}`).then(res => res.json())
      );

      // Step 3: Wait for all detail fetches to complete
      let details = await Promise.all(detailsPromises);


      // Step 4: Merge main API data with fetched details
      let mergedData = details.map((item, index) => ({
        title: item.title.rendered,
        source: item.source_url,
      }));

      setMdpData(mergedData);

      // let dataFormat = await allMdp.map((item, i) => {
      //   return {
      //     mdpID: item.id,
      //     title: item.title.rendered,
      //     source: item.acf.mdp_file,
      //   };
      // });



    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchit();
  }, []);



  // console.log("MdpData", MdpData);



  return (
    <Base>
      <div className="Mdp">
        <PageTitle title={"MANDATORY PUBLIC DISCLOSURE"} width="50%" />

        <div className="headmargin"></div>

        <Container maxWidth="lg">
          <div className="Mdp_data  ">
            <div
              style={{
                backgroundColor: ` var(--sc_blue)`,
                color: "white",
                paddingInline: "2rem",
              }}
              className="Mdp_data flx jcsb mdp_th"
            >
              <div className="Mdp_data-text">
                <h3 className="tal sno">S No.</h3>{" "}
              </div>
              <div className="Mdp_data-text">
                <h3 className="tac title">TITLE</h3>{" "}
              </div>
              <div className="Mdp_data-text">
                <h3 className="tar title">VIEW</h3>{" "}
              </div>
            </div>

            <div className="mdp_th">
              {MdpData.map((item, i) => (
                <>
                  <div
                    style={{
                      backgroundColor: `${i % 2 === 0 ? "var(--sc_ter)" : "var(--sc_blue)"
                        }`,
                      color: `${i % 2 === 0 ? "0" : "white"}`,
                      paddingInline: "2rem",
                    }}
                    className="Mdp_data flx jcsb "
                  >
                    <div className="Mdp_data-text ">
                      <h3 className="tal">
                        {i < 9 ? 0 : ""}
                        {i + 1}
                        {/* {item.mdpID} */}
                      </h3>
                    </div>
                    <div className="Mdp_data-text">
                      <h3 className="tac">{item.title}</h3>{" "}
                    </div>
                    <div className="Mdp_data-text">
                      <h3 className="tar">
                        <Link to={item.source} target="_blank">
                          <Btn rest={"bg_trans blk fw700"}>Click Here</Btn>
                        </Link>
                      </h3>{" "}
                    </div>
                  </div>
                </>
              ))}
            </div>
          </div>
        </Container>

        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default Mdp;
