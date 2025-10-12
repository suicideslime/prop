"use client";

import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getAnalytics } from "@/services/analyticsService/analytics";

export function SectionCards() {
  const today = new Date();
  const priorDate = new Date().setDate(today.getDate() - 30);
  const from = new Date(priorDate).toISOString().split("T")[0];
  const to = today.toISOString().split("T")[0];
  const { data, isLoading, isError } = useQuery({
    queryKey: ["analytics"],
    queryFn:()=> getAnalytics(from,to),
  });

  if (isLoading)
    return <div className="p-4 text-center text-muted-foreground">Loading stats...</div>;
  if (isError)
    return <div className="p-4 text-center text-red-500">Failed to load analytics</div>;

  const stats = data?.data || {
    totalRevenue: 0,
    netProfit: 0,
    avgOccupancy: 0,
    totalBookings: 0,
    newCustomers: [],
  };

  return (
    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {/* Total Revenue */}
      <Card>
        <CardHeader>
          <CardDescription>Total Revenue</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">
            ₦{stats.totalRevenue.toLocaleString()}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp /> +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium">
            Trending up this month <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Revenue trend overview</div>
        </CardFooter>
      </Card>

      {/* Total Bookings */}
      <Card>
        <CardHeader>
          <CardDescription>Total Bookings</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">
            {stats.totalBookings}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp /> +8%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium">
            More bookings this period <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Stable growth observed</div>
        </CardFooter>
      </Card>

      {/* Average Occupancy */}
      <Card>
        <CardHeader>
          <CardDescription>Average Occupancy</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">
            {stats.avgOccupancy}%
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingDown /> -2%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium">
            Slight dip this period <IconTrendingDown className="size-4" />
          </div>
          <div className="text-muted-foreground">Monitor property utilization</div>
        </CardFooter>
      </Card>

      {/* Net Profit */}
      <Card>
        <CardHeader>
          <CardDescription>Net Profit</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">
            ₦{stats.netProfit.toLocaleString()}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp /> +4.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium">
            Profits increasing steadily <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Healthy margin growth</div>
        </CardFooter>
      </Card>
    </div>
  );
}
