
// import { useState } from "react";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// interface AnalyticsHeaderProps {
//   onPeriodChange: (period: string) => void;
//   onRefresh: () => void;
//   isLoading?: boolean;
// }

// const AnalyticsHeader = ({ onPeriodChange, onRefresh, isLoading = false }: AnalyticsHeaderProps) => {
//   const [period, setPeriod] = useState("30days");
  
//   const handlePeriodChange = (value: string) => {
//     setPeriod(value);
//     onPeriodChange(value);
//   };
  
//   return (
//     <Card className="p-4 mb-6">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h2 className="text-lg font-semibold">Analytics Dashboard</h2>
//           <p className="text-sm text-muted-foreground">
//             Insights and performance metrics for your properties
//           </p>
//         </div>
        
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <Select value={period} onValueChange={handlePeriodChange}>
//             <SelectTrigger className="w-[160px]">
//               <SelectValue placeholder="Select period" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="7days">Last 7 days</SelectItem>
//               <SelectItem value="30days">Last 30 days</SelectItem>
//               <SelectItem value="90days">Last 90 days</SelectItem>
//               <SelectItem value="year">Last year</SelectItem>
//             </SelectContent>
//           </Select>
          
//           <Button 
//             variant="outline"
//             onClick={onRefresh}
//             disabled={isLoading}
//           >
//             {isLoading ? "Refreshing..." : "Refresh Analytics"}
//           </Button>
//         </div>
//       </div>
//     </Card>
//   );
// };

// export default AnalyticsHeader;
