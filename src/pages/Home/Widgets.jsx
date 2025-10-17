import React, { useEffect, useState } from "react";
import WidgetTable from "./WidgetTable";
import axios from "axios";
import Cookies from "js-cookie";

import ErrorHandler from "../../utils/errorhandler";

const Widgets = () => {
  const [tableData, setTableData] = useState([]);
  const [widgetsList, setWidgetsList] = useState([]);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [stationFilter, setStationFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const baseUrl = process.env.REACT_APP_BASE_URL;
  const token_key = process.env.REACT_APP_JWT_TOKEN;
  const token = Cookies.get(token_key);

  useEffect(() => {
    const getWidgets = async () => {
      try {
        ErrorHandler.onLoading();
        const { data } = await axios.post(
          `${baseUrl}/User/UserMapDashboard/GetStationSummaryWidget`,
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setWidgetsList(data?.result ?? []);
      } catch (error) {
        ErrorHandler.onLoadingClose();
        ErrorHandler.onError(error);
      }
    };
    getWidgets();
  }, [baseUrl, token]);

  const callGetTableDataApi = async (api, body) => {
    try {
      //ErrorHandler.onLoading();
      const { data } = await axios.post(
        `${baseUrl}/User/UserMapDashboard/${api}`,
        body,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      // ✅ Ensure tableData is an array
      setTableData(data?.result ?? []);
    } catch (error) {
      ErrorHandler.onError(error);
    }
  };

  const appendData = (title) => {
    setStationFilter("");
    setSelectedTitle(title);
    setCurrentPage(1);
    const formdata = new FormData();
    switch (title) {
      case "Active Stations":
        formdata.append("stationStatus", "active");
        callGetTableDataApi("GetActiveInactiveStations", formdata);
        break;
      case "Inactive Stations":
        formdata.append("stationStatus", "inactive");
        callGetTableDataApi("GetActiveInactiveStations", formdata);
        break;
      case "Max Rainfall":
        formdata.append("reportType", "rain");
        callGetTableDataApi("GetMaxRainfallAndTempList", formdata);
        break;
      case "Max Temperature":
        formdata.append("reportType", "temp");
        callGetTableDataApi("GetMaxRainfallAndTempList", formdata);
        break;
      default:
        setTableData([]);
    }
  };

  return (
    <div className="d-flex my-1 flex-wrap">
      {/* Modal */}
      {/* {tableData.length > 0 && ( */}
      <WidgetTable
        tableData={tableData}
        setTableData={setTableData}
        stationFilter={stationFilter}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        selectedTitle={selectedTitle}
        setStationFilter={setStationFilter}
      />
      {/* )} */}

      {/* Widget Cards */}
      {widgetsList.map((w, i) => {
        const handleClick =
          w.title !== "Total Stations" ? () => appendData(w.title) : undefined;

        return (
          <div
            key={i}
            className="me-3 text-center rounded-3 shadow-sm py-3"
            style={{
              background: w?.color ?? "#02b5cb",
              cursor: w.title !== "Total Stations" ? "pointer" : "default",
              color: "#fff",
              width: "10rem",
              height: "5rem",
            }}
            {...(w.title !== "Total Stations"
              ? {
                  onClick: handleClick,
                  "data-bs-toggle": "modal",
                  "data-bs-target": "#exampleModal",
                }
              : {})}
          >
            <h6 className="m-0">{w.title}</h6>
            <p className="fs-5 fw-bold mb-0">{w?.values ?? ""}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Widgets;
