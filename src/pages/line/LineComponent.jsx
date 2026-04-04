import { Box, useTheme } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";

const data = [
  {
    id: "japan",
    data: [
      {
        x: "plane",
        y: 268,
      },
      {
        x: "helicopter",
        y: 100,
      },
      {
        x: "boat",
        y: 36,
      },
      {
        x: "train",
        y: 250,
      },
      {
        x: "subway",
        y: 135,
      },
      {
        x: "bus",
        y: 185,
      },
      {
        x: "car",
        y: 259,
      },
      {
        x: "moto",
        y: 280,
      },
      {
        x: "bicycle",
        y: 247,
      },
      {
        x: "horse",
        y: 180,
      },
      {
        x: "skateboard",
        y: 263,
      },
      {
        x: "others",
        y: 120,
      },
    ],
  },
  {
    id: "france",
    data: [
      {
        x: "plane",
        y: 71,
      },
      {
        x: "helicopter",
        y: 157,
      },
      {
        x: "boat",
        y: 121,
      },
      {
        x: "train",
        y: 19,
      },
      {
        x: "subway",
        y: 12,
      },
      {
        x: "bus",
        y: 187,
      },
      {
        x: "car",
        y: 200,
      },
      {
        x: "moto",
        y: 153,
      },
      {
        x: "bicycle",
        y: 111,
      },
      {
        x: "horse",
        y: 61,
      },
      {
        x: "skateboard",
        y: 260,
      },
      {
        x: "others",
        y: 241,
      },
    ],
  },
  {
    id: "us",
    data: [
      {
        x: "plane",
        y: 268,
      },
      {
        x: "helicopter",
        y: 103,
      },
      {
        x: "boat",
        y: 63,
      },
      {
        x: "train",
        y: 295,
      },
      {
        x: "subway",
        y: 66,
      },
      {
        x: "bus",
        y: 274,
      },
      {
        x: "car",
        y: 109,
      },
      {
        x: "moto",
        y: 87,
      },
      {
        x: "bicycle",
        y: 297,
      },
      {
        x: "horse",
        y: 281,
      },
      {
        x: "skateboard",
        y: 197,
      },
      {
        x: "others",
        y: 160,
      },
    ],
  },
  {
    id: "germany",
    data: [
      {
        x: "plane",
        y: 299,
      },
      {
        x: "helicopter",
        y: 115,
      },
      {
        x: "boat",
        y: 102,
      },
      {
        x: "train",
        y: 106,
      },
      {
        x: "subway",
        y: 127,
      },
      {
        x: "bus",
        y: 218,
      },
      {
        x: "car",
        y: 235,
      },
      {
        x: "moto",
        y: 99,
      },
      {
        x: "bicycle",
        y: 272,
      },
      {
        x: "horse",
        y: 179,
      },
      {
        x: "skateboard",
        y: 99,
      },
      {
        x: "others",
        y: 281,
      },
    ],
  },
  {
    id: "norway",
    data: [
      {
        x: "plane",
        y: 237,
      },
      {
        x: "helicopter",
        y: 22,
      },
      {
        x: "boat",
        y: 277,
      },
      {
        x: "train",
        y: 254,
      },
      {
        x: "subway",
        y: 140,
      },
      {
        x: "bus",
        y: 219,
      },
      {
        x: "car",
        y: 81,
      },
      {
        x: "moto",
        y: 245,
      },
      {
        x: "bicycle",
        y: 28,
      },
      {
        x: "horse",
        y: 242,
      },
      {
        x: "skateboard",
        y: 45,
      },
      {
        x: "others",
        y: 206,
      },
    ],
  },
];

export default function LineComponent({ isDashboard = false }) {
  const theme = useTheme();

  return (
    <Box sx={{ height: isDashboard ? "280px" : "75vh" }}>
      <ResponsiveLine /* or Line for fixed dimensions */
        data={data}
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: true,
          reverse: false,
        }}
        axisBottom={{
          legend: isDashboard ? undefined : "transportation",
          legendOffset: 36,
        }}
        axisLeft={{
          legend: isDashboard ? undefined : "count",
          legendOffset: -40,
        }}
        pointSize={10}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "seriesColor" }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        curve="catmullRom"
        theme={{
          text: {
            fontSize: 11,
            fill: "black",
            outlineWidth: 0,
            outlineColor: "#ffffff",
          },
          axis: {
            domain: {
              line: {
                stroke: theme.palette.text.primary,
                strokeWidth: 1,
              },
            },
            legend: {
              text: {
                fontSize: 12,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
              },
            },
            ticks: {
              line: {
                stroke: "#777777",
                strokeWidth: 1,
              },
              text: {
                fontSize: 11,
                fill: theme.palette.text.secondary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
          },
          grid: {
            line: {
              stroke: "#dddddd",
              strokeWidth: 0,
            },
          },
          legends: {
            title: {
              text: {
                fontSize: 11,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
            text: {
              fontSize: 11,
              fill: theme.palette.text.primary,
              outlineWidth: 0,
              outlineColor: "#ffffff",
            },
            ticks: {
              line: {},
              text: {
                fontSize: 10,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
          },
          annotations: {
            text: {
              fontSize: 13,
              fill: "white",
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            link: {
              stroke: "#f80000",
              strokeWidth: 1,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            outline: {
              stroke: "#ff0000",
              strokeWidth: 2,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            symbol: {
              fill: theme.palette.text.primary,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
          },
          tooltip: {
            wrapper: {},
            container: {
              background: theme.palette.background.default,
              color: theme.palette.text.primary,
              fontSize: 12,
            },
            basic: {},
            chip: {},
            table: {},
            tableCell: {},
            tableCellValue: {},
          },
        }}
        legends={[
          {
            anchor: "bottom-right",
            direction: "column",
            translateX: 100,
            itemWidth: 80,
            itemHeight: 22,
            symbolShape: "circle",
          },
        ]}
      />
    </Box>
  );
}
