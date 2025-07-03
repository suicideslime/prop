
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";

// interface StatCardProps {
//   title: string;
//   value: number | string;
//   change?: number;
//   unit?: string;
//   icon?: React.ReactNode;
//   progress?: number;
//   description?: string;
//   className?: string;
// }

// const StatCard = ({
//   title,
//   value,
//   change,
//   unit = "",
//   icon,
//   progress,
//   description,
//   className = "",
// }: StatCardProps) => {
//   const isPositiveChange = typeof change === 'number' && change > 0;
//   const isNegativeChange = typeof change === 'number' && change < 0;
  
//   return (
//     <Card className={className}>
//       <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
//         <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
//         {icon && <div className="text-muted-foreground">{icon}</div>}
//       </CardHeader>
//       <CardContent>
//         <div className="flex items-center">
//           <div className="text-2xl font-bold">
//             {value}
//             {unit && <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>}
//           </div>
          
//           {typeof change === 'number' && (
//             <div 
//               className={`ml-2 text-xs font-medium ${
//                 isPositiveChange 
//                   ? 'text-green-600' 
//                   : isNegativeChange 
//                   ? 'text-red-600' 
//                   : 'text-gray-500'
//               }`}
//             >
//               {change > 0 ? '+' : ''}{change}%
//             </div>
//           )}
//         </div>
        
//         {progress !== undefined && (
//           <Progress 
//             value={progress} 
//             className="h-1 mt-2" 
//           />
//         )}
        
//         {description && (
//           <p className="text-xs text-muted-foreground mt-2">{description}</p>
//         )}
//       </CardContent>
//     </Card>
//   );
// };

// export default StatCard;
