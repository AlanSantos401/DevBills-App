import React from "react";
import { Dimensions } from "react-native";
import Svg, { Line, Rect, Text as SvgText } from "react-native-svg";

const screenWidth = Dimensions.get("window").width;
const chartHeight = 180;
const bottomPadding = 30;
const leftPadding = 40;

interface BarChartCustomProps {
  data: { name: string; expenses: number; income: number }[];
}

export const BarChartCustom = ({ data }: BarChartCustomProps) => {
  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.map((d) => Math.max(d.expenses, d.income)), 400);
  const yStep = 400;
  const barWidth = 25;
  const barSpacing = 10;
  const monthSpacing = 30;

  const chartWidth = leftPadding + data.length * (barWidth * 2 + barSpacing + monthSpacing);

  return (
    <Svg width={screenWidth - 32} height={chartHeight + bottomPadding}>
      {Array.from({ length: Math.ceil(maxValue / yStep) + 1 }).map((_, i) => {
        const value = i * yStep;
        const y = chartHeight - (value / maxValue) * chartHeight;
        return (
          <React.Fragment key={i}>
            <Line x1={leftPadding} x2={chartWidth} y1={y} y2={y} stroke="#2c2c2c" strokeWidth={1} />
            <SvgText x={leftPadding - 5} y={y + 4} fontSize={10} fill="#94A3B8" textAnchor="end">
              {value === 0 ? "" : value}
            </SvgText>
          </React.Fragment>
        );
      })}

      {data.map((item, index) => {
        const startX = leftPadding + index * (barWidth * 2 + barSpacing + monthSpacing);
        const expHeight = (item.expenses / maxValue) * chartHeight;
        const incHeight = (item.income / maxValue) * chartHeight;

        return (
          <React.Fragment key={index}>
            <Rect x={startX} y={chartHeight - expHeight} width={barWidth} height={expHeight} fill="#FF6384" />
            <Rect x={startX + barWidth + barSpacing} y={chartHeight - incHeight} width={barWidth} height={incHeight} fill="#37E359" />
            <SvgText x={startX + barWidth + barSpacing / 2} y={chartHeight + 15} fontSize={10} fill="#94A3B8" textAnchor="middle">
              {item.name}
            </SvgText>
          </React.Fragment>
        );
      })}
    </Svg>
  );
};
