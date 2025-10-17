// import React, { useCallback, useEffect, useState } from "react";
// import Select from "react-select";
// import Cookies from "js-cookie";

// import ErrorHandler from "../../../utils/errorhandler";
// import axios from "axios";

// const DistrictDropDown = (props) => {
//   const {
//     Disctrict,
//     setDisctrict,
//     profileDisctricts,
//     DisctrictError,
//     setDisctrictError,
//   } = props;

//   const options = profileDisctricts.map((d) => ({
//     value: d.value,
//     label: d.name,
//   }));

//   return (
//     <div>
//       <label htmlFor="District" className="label-primary">
//         District
//       </label>
//       <Select
//         inputId="District"
//         options={options}
//         value={profileDisctricts.find((d) => d.value === Disctrict)} // fallback to first option
//         onChange={(option) => {
//           setDisctrict(option.value);
//         }}
//         isSearchable
//         placeholder="Select State "
//         styles={{
//           control: (base) => ({
//             ...base,
//             borderRadius: "1rem",
//             minHeight: "40px",
//           }),
//           menu: (base) => ({
//             ...base,
//             zIndex: 1000,
//             position: "absolute",
//           }),
//         }}
//       />
//       {DisctrictError ? (
//         <span className="text-danger">*please District stations</span>
//       ) : (
//         <span></span>
//       )}
//     </div>
//   );
// };

// export default DistrictDropDown;

import React from "react";
import Select from "react-select";

const DistrictDropDown = ({
  District,
  setDistrict,
  profileDistricts,
  districtError,
}) => {
  const options = profileDistricts.map((d) => ({
    value: d.value,
    label: d.name,
  }));

  return (
    <div>
      <label htmlFor="District" className="label-primary">
        District
      </label>
      <Select
        inputId="District"
        options={options}
        value={options.find((d) => d.value === District) || null}
        onChange={(option) => setDistrict(option.value)}
        isSearchable
        placeholder="Select District"
        styles={{
          control: (base, state) => ({
            ...base,
            borderRadius: "1rem",
            minHeight: "40px",
            borderColor: districtError ? "red" : base.borderColor,
            boxShadow: state.isFocused ? "0 0 0 1px #2684FF" : "none",
            "&:hover": {
              borderColor: districtError ? "red" : "#2684FF",
            },
          }),
          menu: (base) => ({
            ...base,
            zIndex: 1000,
            position: "absolute",
          }),
        }}
      />
      {districtError && (
        <span className="text-danger">*Please select a district</span>
      )}
    </div>
  );
};

export default DistrictDropDown;
