import React, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { getAdminProducts } from "../Services/api";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

// const style = {
//   height: 30,
//   border: "1px solid green",
//   margin: 6,
//   padding: 8,
// };

const AdminProducts = () => {
  /* Infinitescroll */

  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchAdminProduct = async () => {
    const data = await getAdminProducts(page);

    if (data.length === 0) {
      setHasMore(false);
      return;
    }
    setImages((image) => [...image, ...data]);
    setPage((prevPage) => prevPage + 1);
  };

  useEffect(() => {
    fetchAdminProduct();
  }, []);

  return (
    <>
      <div>
        <InfiniteScroll
          dataLength={images.length}
          next={fetchAdminProduct}
          hasMore={hasMore}
          loader={<h4>Loading...</h4>}
          //   height={400}
          endMessage={
            <p style={{ textAlign: "center" }}>
              <b>Yay! You have seen it all</b>
            </p>
          }
        >
          <Grid container spacing={2}>
            {images.map((image) => {
              return (
                <Grid key={image.id} size={6}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      borderRadius: 0,
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxSizing: "border-box",
                      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="150"
                      image={
                         image.images
                          ? image.images[0]
                          : image.images || image.thumbnail
                      }
                      alt={image.title}
                      sx={{ objectFit: "contain", p: 2, cursor: "pointer" }}
                    />
                    <CardContent>
                      <Typography
                        gutterBottom
                        variant="subtitle2"
                        component="div"
                        sx={{
                          fontWeight: "bold",
                          height: "2em",
                          overflow: "hidden",
                          mb: 1,
                        }}
                      >
                        {image.title.length > 40
                          ? `${image.title.substring(0, 40)}...`
                          : image.title}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </InfiniteScroll>
      </div>
    </>
  );
};

export default AdminProducts;
