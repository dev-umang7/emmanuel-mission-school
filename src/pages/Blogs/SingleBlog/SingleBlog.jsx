import React, { useEffect, useState } from "react";
import "./SingleBlog.scss";
import { BlogCard, PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { Box, Grid } from "@mui/material";
import { blog_img } from "../../../assets";
// import { clientFetch } from "../../../api/fetchEM";
import axios from "axios";
import { useSelector } from "react-redux";
import { SelectPosts } from "../../../redux/EmSlice";
import { useLocation, useParams } from "react-router-dom";

// Emmbed URL - https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/posts?_embed&include[]=
// posts URL  - https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/posts?include[]=

const SingleBlog = () => {
  let { id } = useParams();
  const [post, setPost] = useState({});
  const [fImg, setFImg] = useState("");

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        `https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/posts?_embed&include[]=${id}`
      );
      let singleBlog = await fetchNew.json();
      setPost(singleBlog[0]);
      // setFImg(singleBlog[0]._links["wp:featuredmedia"]?.[0]?.source_url);
      setFImg(singleBlog[0]._embedded["wp:featuredmedia"]?.[0]?.link);
    } catch (error) {
      console.log(error);
    }
  };

  console.log("fimg", fImg);

  useEffect(() => {
    fetchit();
  }, []);

  console.log("single Post", post);
  console.log("Featured Img", fImg);

  return (
    <Base>
      <PageTitle width="70%" title={post && post?.title?.rendered} />

      <div className="SingleBlog ">
        <Box py={4}></Box>
        <Container maxWidth="lg">
          {/* Rendered Content */}

          <Box>
            <img src={fImg} alt="" className="w100" />
          </Box>

          <div
            dangerouslySetInnerHTML={{
              __html: post && post?.content?.rendered,
            }}
          ></div>
        </Container>
        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default SingleBlog;
