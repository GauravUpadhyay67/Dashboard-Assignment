export default {
  CSPM: [
    {
      id: "cloud-risk",
      name: "Cloud Account Risk Assessment",
      type: "donut",
      data: [
        { name: "Passed", value: 7253 },
        { name: "Failed", value: 1689 },
        { name: "Warning", value: 681 },
        { name: "Not available", value: 36 },
      ],
    },
    {
      id: "cloud-accounts",
      name: "Cloud Accounts",
      type: "text",
      text: "2 Total (2 Connected, 2 Not Connected)",
    },
  ],
  CWPP: [
    {
      id: "workload-alerts",
      name: "Workload Alerts",
      type: "text",
      text: "No Graph data available!",
    },
  ],
  Registry: [
    {
      id: "image-risk",
      name: "Image Risk Assessment",
      type: "text",
      text: "1470 Total Vulnerabilities",
    },
  ],
};
