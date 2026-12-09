// The hero: a corner of a store's admin, put together from the components, all live.
import { Box } from "../../registry/react/box";
import { Badge } from "../../registry/react/badge";
import { Button } from "../../registry/react/button";
import { Progress } from "../../registry/react/progress";
import { Switch } from "../../registry/react/switch";
import { Table } from "../../registry/react/table";
import { Tabs } from "../../registry/react/tabs";
import { Avatar } from "../../registry/react/avatar";

const STATUS = { Paid: "success", Waiting: "pending", Shipped: "primary" } as const;
const ORDERS = [
  { id: "#1304", buyer: "Marcus Hale", status: "Waiting", total: "$73.90" },
  { id: "#1303", buyer: "Rina Putri", status: "Paid", total: "$48.90" },
  { id: "#1302", buyer: "Sarah Lee", status: "Shipped", total: "$120.00" },
] as const;

function Orders() {
  return (
    <Table
      columns={[
        { key: "id", label: "Order" },
        { key: "buyer", label: "Buyer" },
        { key: "status", label: "Status", render: (row) => <Badge variant={STATUS[row.status as keyof typeof STATUS]} look="outline">{row.status}</Badge> },
        { key: "total", label: "Total", align: "end" },
      ]}
      rows={ORDERS.map((o) => ({ ...o }))}
    />
  );
}

export default function HeroShowcase() {
  return (
    <div className="relative">
      <Box raised="double" className="p-0">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <p className="font-medium text-foreground">Orders</p>
            <p className="text-xs text-muted-foreground">Today, 9 December</p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" look="outline" variant="ghost" className="hidden sm:inline-flex">Export</Button>
            <Button size="sm">New order</Button>
          </div>
        </div>
        <div className="overflow-x-auto px-5 pt-3 pb-5">
          <Tabs
            items={[
              { value: "all", label: "All", content: <div className="pt-2"><Orders /></div> },
              { value: "waiting", label: "Waiting", content: <p className="p-3 text-muted-foreground">One order is waiting to be confirmed.</p> },
              { value: "shipped", label: "Shipped", content: <p className="p-3 text-muted-foreground">One order is on its way.</p> },
            ]}
          />
        </div>
        <div className="flex items-center justify-end gap-6 border-t border-border px-5 pt-4 pb-5 text-muted-foreground">
          <span>3 orders</span>
          <span className="font-medium text-foreground">$242.80</span>
        </div>
      </Box>
      <Box className="absolute -bottom-[6.75rem] -left-6 hidden w-64 flex-col gap-4 sm:flex lg:-left-12">
        <div className="flex items-center gap-3">
          <Avatar fallback="RP" size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-foreground">Rina Putri</p>
            <p className="text-xs text-muted-foreground">Store owner</p>
          </div>
        </div>
        <Progress value={72} label="Monthly target" />
        <Switch label="Accept new orders" defaultChecked size="sm" />
      </Box>
    </div>
  );
}
