import { user } from "@/libs/data/mypage";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { Button, Stack, Typography } from "@mui/material";
import { Field } from "./Field";
import PageTitle from "./PageTitle";

const MyProfile = () => {
  return (
    <div>
      <PageTitle title="My Profile" />
      <Stack className="form-box">
        <Typography className="form-title">Photo</Typography>
        <Stack className="photo-box">
          <img src={user.image} alt="" />
          <Stack className="photo-upload">
            <Button component="label" className="outline-button">
              Upload Profile Image
              <input type="file" hidden accept="image/jpeg, image/png" />
            </Button>
            <span>A photo must be in JPG, JPEG or PNG format!</span>
          </Stack>
        </Stack>
        <Stack className="form-row">
          <Field label="Username" defaultValue={user.name} />
          <Field label="Phone" defaultValue={user.phone} />
        </Stack>
        <Field label="Address" defaultValue={user.address} />
        <Button className="submit-button" endIcon={<NorthEastIcon />}>
          Update Profile
        </Button>
      </Stack>
    </div>
  );
};

export default MyProfile;
