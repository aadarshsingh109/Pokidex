import { Radar, RadarChart, PolarGrid, PolarAngleAxis } from "recharts";

const HexaGraph = ({
  data,
}: {
  data: { subject: string; value: number; fullMark: number }[];
}) => {
  return (
    <>
      <RadarChart width={250} height={250} data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="stat" />
        <Radar dataKey="value" fill="rgba(239,68,68,0.3)" stroke="#ef4444" />
      </RadarChart>
    </>
  );
};

export default HexaGraph;
