// import {
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
//   ChartLegend,
//   ChartLegendContent
// } from "@/components/ui/chart";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   ResponsiveContainer,
//   Tooltip,
//   Legend
// } from "recharts";

// // Allow more flexible data types for different chart types
// type ChartData = any[];

// interface AnalyticsChartProps {
//   title: string;
//   description?: string;
//   data: ChartData;
//   type: "line" | "bar" | "pie";
//   dataKeys: string[];
//   colors?: string[];
//   className?: string;
//   height?: number;
// }

// const defaultColors = [
//   "#8B5CF6", // Purple
//   "#3B82F6", // Blue
//   "#10B981", // Green
//   "#F59E0B", // Amber
//   "#EF4444", // Red
//   "#EC4899", // Pink
//   "#6366F1", // Indigo
//   "#14B8A6", // Teal
//   "#F97316", // Orange
//   "#8B5CF6", // Purple (repeat)
// ];

// const AnalyticsChart = ({
//   title,
//   description,
//   data,
//   type,
//   dataKeys,
//   colors = defaultColors,
//   className = "",
//   height = 300
// }: AnalyticsChartProps) => {
//   const chartConfig = Object.fromEntries(
//     dataKeys.map((key, index) => [key, { color: colors[index % colors.length] }])
//   );

//   const renderChart = () => {
//     switch (type) {
//       case "line":
//         return (
//           <ChartContainer config={chartConfig}>
//             <LineChart data={data}>
//               <CartesianGrid strokeDasharray="3 3" vertical={false} />
//               <XAxis
//                 dataKey="name"
//                 tickLine={false}
//                 axisLine={false}
//                 tick={{ fontSize: 12 }}
//               />
//               <YAxis
//                 tickLine={false}
//                 axisLine={false}
//                 tick={{ fontSize: 12 }}
//               />
//               <ChartTooltip
//                 content={({ active, payload, label }) => (
//                   <ChartTooltipContent
//                     active={active}
//                     payload={payload}
//                     label={label}
//                   />
//                 )}
//               />
//               <ChartLegend
//                 content={({ payload }) => (
//                   <ChartLegendContent
//                     className="mt-4" 
//                     payload={payload}
//                   />
//                 )}
//               />
//               {dataKeys.map((key, index) => (
//                 <Line 
//                   key={key}
//                   type="monotone" 
//                   dataKey={key} 
//                   stroke={colors[index % colors.length]}
//                   strokeWidth={2}
//                   dot={{ strokeWidth: 2, r: 2 }}
//                   activeDot={{ r: 4, strokeWidth: 0 }}
//                 />
//               ))}
//             </LineChart>
//           </ChartContainer>
//         );
        
//       case "bar":
//         return (
//           <ChartContainer config={chartConfig}>
//             <BarChart data={data}>
//               <CartesianGrid strokeDasharray="3 3" vertical={false} />
//               <XAxis
//                 dataKey="name"
//                 tickLine={false}
//                 axisLine={false}
//                 tick={{ fontSize: 12 }}
//               />
//               <YAxis
//                 tickLine={false}
//                 axisLine={false}
//                 tick={{ fontSize: 12 }}
//               />
//               <ChartTooltip
//                 content={({ active, payload, label }) => (
//                   <ChartTooltipContent
//                     active={active}
//                     payload={payload}
//                     label={label}
//                   />
//                 )}
//               />
//               <ChartLegend
//                 content={({ payload }) => (
//                   <ChartLegendContent
//                     className="mt-4" 
//                     payload={payload}
//                   />
//                 )}
//               />
//               {dataKeys.map((key, index) => (
//                 <Bar
//                   key={key}
//                   dataKey={key}
//                   fill={colors[index % colors.length]}
//                   radius={[4, 4, 0, 0]}
//                 />
//               ))}
//             </BarChart>
//           </ChartContainer>
//         );
        
//       case "pie":
//         return (
//           <ChartContainer config={chartConfig}>
//             <PieChart>
//               <Pie
//                 data={data}
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={60}
//                 outerRadius={80}
//                 paddingAngle={2}
//                 dataKey="value"
//                 nameKey="name"
//                 label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                 labelLine={false}
//               >
//                 {data.map((entry, index) => (
//                   <Cell
//                     key={`cell-${index}`}
//                     fill={colors[index % colors.length]}
//                   />
//                 ))}
//               </Pie>
//               <ChartTooltip
//                 content={({ active, payload }) => (
//                   <ChartTooltipContent
//                     active={active}
//                     payload={payload}
//                     nameKey="name"
//                     labelKey="value"
//                   />
//                 )}
//               />
//               <ChartLegend
//                 content={({ payload }) => (
//                   <ChartLegendContent
//                     className="mt-4" 
//                     payload={payload}
//                     nameKey="name"
//                   />
//                 )}
//               />
//             </PieChart>
//           </ChartContainer>
//         );
        
//       default:
//         return null;
//     }
//   };

//   return (
//     <Card className={className}>
//       <CardHeader>
//         <CardTitle className="text-md font-medium">{title}</CardTitle>
//         {description && <p className="text-sm text-muted-foreground">{description}</p>}
//       </CardHeader>
//       <CardContent className="pt-0">
//         <div style={{ height: height }}>
//           {renderChart()}
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default AnalyticsChart;
