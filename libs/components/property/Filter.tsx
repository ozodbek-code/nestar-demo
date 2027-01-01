import {
  counts,
  locations,
  options,
  propertyTypes,
  squares,
} from "@/libs/data/property";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import RefreshIcon from "@mui/icons-material/Refresh";
import {
  Button,
  Checkbox,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Typography,
} from "@mui/material";

const CheckboxRow = ({ label }: { label: string }) => (
  <Stack className={"input-box"}>
    <Checkbox
      id={label}
      className="property-checkbox"
      color="default"
      size="small"
    />
    <label htmlFor={label} style={{ cursor: "pointer" }}>
      <Typography className="property-type">{label}</Typography>
    </label>
  </Stack>
);

const CountButtons = () => (
  <Stack className="button-group">
    {counts.map((count, index) => (
      <Button key={count} className={index === 0 ? "active" : ""}>
        {count}
      </Button>
    ))}
  </Stack>
);

const SquareSelect = ({ label, value }: { label: string; value: number }) => (
  <FormControl>
    <InputLabel id={`square-${label}-label`}>{label}</InputLabel>
    <Select
      labelId={`square-${label}-label`}
      id={`square-${label}`}
      defaultValue={value}
      label={label}
      MenuProps={{ PaperProps: { style: { maxHeight: "200px" } } }}
    >
      {squares.map((square) => (
        <MenuItem value={square} key={square}>
          {square}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);

const Filter = () => {
  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find Your Home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking for?"}
            endAdornment={<CancelRoundedIcon />}
          />
          <img src={"/img/icons/search_icon.png"} alt={""} />
          <IconButton aria-label="Reset">
            <RefreshIcon />
          </IconButton>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"} style={{ textShadow: "0px 3px 4px #b9b9b9" }}>
          Location
        </p>
        <Stack className={"property-location"}>
          {locations.map((location) => (
            <CheckboxRow label={location} key={location} />
          ))}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Property Type</Typography>
        {propertyTypes.map((type) => (
          <CheckboxRow label={type} key={type} />
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Rooms</Typography>
        <CountButtons />
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Bedrooms</Typography>
        <CountButtons />
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Options</Typography>
        {options.map((option) => (
          <CheckboxRow label={option} key={option} />
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Square meter</Typography>
        <Stack className="square-year-input">
          <SquareSelect label="Min" value={0} />
          <div className="central-divider"></div>
          <SquareSelect label="Max" value={500} />
        </Stack>
      </Stack>
      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className="square-year-input">
          <input type="number" placeholder="$ min" min={0} defaultValue={0} />
          <div className="central-divider"></div>
          <input
            type="number"
            placeholder="$ max"
            min={0}
            defaultValue={2000000}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
