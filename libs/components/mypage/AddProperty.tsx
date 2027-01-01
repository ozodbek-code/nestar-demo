import { locations, propertyTypes, squares } from "@/libs/data/property";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { Button, Stack, Typography } from "@mui/material";
import { Field, SelectField } from "./Field";
import PageTitle from "./PageTitle";

const yesNo = ["Yes", "No"];
const counts = [1, 2, 3, 4, 5];

const AddProperty = () => {
  return (
    <div>
      <PageTitle title="Add New Property" />
      <Stack className="form-box">
        <Field label="Title" />
        <Stack className="form-row">
          <Field label="Price" />
          <SelectField label="Select Type" options={propertyTypes} />
        </Stack>
        <Stack className="form-row">
          <SelectField label="Select Location" options={locations} />
          <Field label="Address" />
        </Stack>
        <Stack className="form-row">
          <SelectField label="Barter" options={yesNo} />
          <SelectField label="Rent" options={yesNo} />
        </Stack>
        <Stack className="form-row">
          <SelectField label="Rooms" options={counts} />
          <SelectField label="Bed" options={counts} />
          <SelectField label="Square" options={squares.slice(1)} />
        </Stack>
        <Typography className="form-title">Property Description</Typography>
        <label className="field">
          Description
          <textarea />
        </label>
        <Typography className="form-title">
          Upload photos of your property
        </Typography>
        <Stack className="upload-box">
          <AddPhotoAlternateOutlinedIcon className="upload-icon" />
          <Typography className="form-title">
            Drag and drop images here
          </Typography>
          <span>Photos must be JPEG or PNG format and least 2048x768</span>
          <Button
            component="label"
            className="outline-button"
            endIcon={<NorthEastIcon />}
          >
            Browse Files
            <input type="file" hidden multiple accept="image/jpeg, image/png" />
          </Button>
        </Stack>
        <Button className="submit-button">Save</Button>
      </Stack>
    </div>
  );
};

export default AddProperty;
