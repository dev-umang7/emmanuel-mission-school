import React, { useEffect, useState } from "react";
import "./Blogs.scss";
import { BlogCard, PageTitle } from "../../components/ui";
import { Base } from "../../Templates";
import Container from "@mui/material/Container";
import { Box, Grid } from "@mui/material";
import { blog_img } from "../../assets";
// import { clientFetch } from "../../api/fetchEM";
import axios from "axios";
import { SelectPosts } from "../../redux/EmSlice";
import { useSelector } from "react-redux";

// const fetchit = async () => {
//   try {
//     let fetchNew = await fetch(
//       "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/media/?per_page=15"
//     );
//     let revice = await fetchNew.json();

//     let storeImgs = await revice.map((item) => item.source_url);

//     setImgViews(storeImgs);

//     console.log(revice);
//   } catch (error) {
//     console.log(error);
//   }
// };

// 9170412474;

// https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/posts?include[]=1000751

const Blogs = () => {
  const [posts, setPosts] = useState([]);

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/posts?_embed"
      );
      let allPosts = await fetchNew.json();

      let dataFormat = await allPosts.map((item, i) => {
        console.log("featured image", item._embedded["wp:featuredmedia"]);

        return {
          postID: item.id,
          title: item.title.rendered,
          thumbnail: item._embedded["wp:featuredmedia"]?.[0]?.source_url,
        };
      });

      console.log("allPosts", allPosts);
      setPosts(dataFormat);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchit();
  }, []);

  console.log("posts", posts);

  return (
    <Base>
      <PageTitle title={"BLOGS"} />

      <div className="Blogs sc_bg-lg ofh ">
        <Box py={4}></Box>
        <Container maxWidth="lg">
          <div className="Blogs_box">
            <div className="flx flxw blogs_board">
              <Grid
                container

                // alignItems={"center"}
                // justifyContent={'space-evenly'}
              >
                {posts &&
                  posts.map((post) => (
                    <Grid item lg={6}>
                      <BlogCard
                        goto={post.postID}
                        img={post.thumbnail}
                        title={post.title}
                        rest={"blog_desc"}
                      />
                    </Grid>
                  ))}
              </Grid>
            </div>
          </div>
        </Container>
        <div className="spacer"></div>
      </div>
    </Base>
  );
};

export default Blogs;
