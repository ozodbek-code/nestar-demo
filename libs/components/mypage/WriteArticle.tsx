import { categories } from "@/libs/data/community";
import { Button, Stack } from "@mui/material";
import { Field, SelectField } from "./Field";
import PageTitle from "./PageTitle";

const WriteArticle = () => {
  return (
    <div>
      <PageTitle title="Write an Article" desc="Feel free to write your ideas!" />
      <Stack className="form-box">
        <Stack className="form-row">
          <SelectField label="Category" options={categories.map(({ label }) => label)} />
          <Field label="Title" placeholder="Type Title" />
        </Stack>
        <label className="field">
          Content
          <textarea className="tall" placeholder="Type here" />
        </label>
        <Button className="submit-button">Register</Button>
      </Stack>
    </div>
  );
};

export default WriteArticle;
