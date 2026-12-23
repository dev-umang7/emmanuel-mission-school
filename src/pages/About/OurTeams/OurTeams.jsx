import React, { useEffect, useState } from "react";
import "./OurTeams.scss";
import { DirectorIntro, PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { Box } from "@mui/material";

const OurTeams = () => {
    const [staffImg, setStaffImg] = useState("");

    const fetchitt = async () => {
        try {
            // Step 1: Fetch the main API
            let fetchNew = await fetch(
                "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
            );
            let allSpotlight = await fetchNew.json();

            // Step 1: Home Slider ID
            let filterOutSpotlight = await allSpotlight.filter(
                (item) => item.id === 1000989
            );

            // Step 2: Fetch all "details_url" in parallel
            let detailsPromises = filterOutSpotlight[0].acf.spotlight.map((imgid) =>
                fetch(
                    `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${imgid}`
                )
                    .then((res) => res.json())
                    .then((item) => item.source_url)
            );

            // Step 3: Wait for all detail fetches to complete
            let details = await Promise.all(detailsPromises);

            setStaffImg(details[0]);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchitt();
    }, []);

    return (
        <Base>
            <PageTitle title={"Our Team"} width="40%" />
            <div className="PresidentCEO p2">
               
                <Container maxWidth="xl">
                    <Box sx={{
                        padding: {
                            xl: 10
                        }
                    }}>
                        <img src={staffImg} alt="" className="w100" />
                    </Box>

                </Container>
                <div className="spacer"></div>
            </div>
        </Base>
    );
};

export default OurTeams;
