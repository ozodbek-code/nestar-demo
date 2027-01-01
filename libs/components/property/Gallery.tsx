import { Stack } from "@mui/material";
import { useState } from "react";

const Gallery = ({ images }: { images: string[] }) => {
  const [selected, setSelected] = useState(images[0]);

  return (
    <Stack className={"images"}>
      <Stack className={"main-image"}>
        <img src={selected} alt={"main-image"} />
      </Stack>
      <Stack className={"sub-images"}>
        {images.map((image) => (
          <Stack
            className={"sub-img-box"}
            onClick={() => setSelected(image)}
            key={image}
          >
            <img src={image} alt={"sub-image"} />
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
};

export default Gallery;
