import { faqCategories, faqs } from "@/libs/data/cs";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";

const Faq = () => {
  const [category, setCategory] = useState("property");

  return (
    <Stack className={"faq-content"}>
      <Box className={"categories"} component={"div"}>
        {faqCategories.map(({ value, label }) => (
          <div
            key={value}
            className={value === category ? "active" : ""}
            onClick={() => setCategory(value)}
          >
            {label}
          </div>
        ))}
      </Box>
      <Box className={"wrap"} component={"div"}>
        {faqs[category].map(({ subject, content }) => (
          <Accordion
            key={subject}
            disableGutters
            elevation={0}
            square
            sx={{
              border: "1px solid #eee",
              "&:not(:last-child)": { borderBottom: 0 },
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary
              className="question"
              expandIcon={<KeyboardArrowDownRoundedIcon />}
            >
              <Typography className="badge" variant={"h4"}>
                Q
              </Typography>
              <Typography>{subject}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack className={"answer"}>
                <Typography className="badge" variant={"h4"}>
                  A
                </Typography>
                <Typography>{content}</Typography>
              </Stack>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Stack>
  );
};

export default Faq;
