import { useEffect, useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import {
    Table,
    TableCell,
    TableHeader,
    TableRow,
    TableBody,
} from "../../components/ui/table";
import { GetAllOrderData } from "../../services/api";
import { ChevronDown, ChevronUp } from "lucide-react";

// Interfaces
interface Product {
    name: string;
    description: string;
    price: number;
    unit: string;
    quantity: number;
}

interface Order {
    _id: string;
    shopName: string;
    shopId: string;
    customerId: string;
    emailId: string;
    mobileNumber: string;
    address: string;
    state: string;
    zipCode: string;
    status: string;
    products: Product[];
    createdAt: string;
    updatedAt: string;
}

export default function OrderData() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [expandedRows, setExpandedRows] = useState<string[]>([]);

    // Fetch Orders
    const getOrderData = async () => {
        try {
            const res = await GetAllOrderData();
            console.log("Orders:", res);
            setOrders(res || []);
        } catch (err) {
            console.error("Failed to fetch orders:", err);
        }
    };

    useEffect(() => {
        getOrderData();
    }, []);

    // Toggle dropdown for products
    const toggleRow = (orderId: string) => {
        setExpandedRows((prev) =>
            prev.includes(orderId)
                ? prev.filter((id) => id !== orderId)
                : [...prev, orderId]
        );
    };

    return (
        <>
            <PageBreadcrumb pageTitle="Orders" />
            <div className="space-y-6">
                <ComponentCard title="Orders">
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                        <div className="max-w-full overflow-x-auto">
                            <Table>
                                {/* Table Header */}
                                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                    <TableRow>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Shop Name
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Email
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Phone
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Address
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Status
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 text-center"
                                        >
                                            Products
                                        </TableCell>
                                    </TableRow>
                                </TableHeader>

                                {/* Table Body */}
                                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                    {orders.map((order) => {
                                        const isExpanded = expandedRows.includes(order._id);

                                        return (
                                            <>
                                                {/* Main Row */}
                                                <TableRow
                                                    key={order._id}
                                                    className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.06]"
                                                >
                                                    <TableCell className="px-5 py-4 text-start font-medium text-gray-800 dark:text-white/90">
                                                        {order.shopName}
                                                    </TableCell>

                                                    <TableCell className="px-4 py-3 text-gray-500 dark:text-gray-400">
                                                        {order.emailId}
                                                    </TableCell>

                                                    <TableCell className="px-4 py-3 text-gray-500 dark:text-gray-400">
                                                        {order.mobileNumber}
                                                    </TableCell>

                                                    <TableCell className="px-4 py-3 text-gray-500 dark:text-gray-400">
                                                        {order.state} - {order.zipCode}
                                                    </TableCell>

                                                    <TableCell className="px-4 py-3">
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === "Pending"
                                                                    ? "bg-yellow-100 text-yellow-700"
                                                                    : order.status === "Completed"
                                                                        ? "bg-green-100 text-green-700"
                                                                        : "bg-gray-100 text-gray-700"
                                                                }`}
                                                        >
                                                            {order.status}
                                                        </span>
                                                    </TableCell>

                                                    <TableCell className="text-center px-4 py-3">
                                                        <button
                                                            onClick={() => toggleRow(order._id)}
                                                            className="flex items-center justify-center w-full"
                                                        >
                                                            {isExpanded ? (
                                                                <ChevronUp size={18} />
                                                            ) : (
                                                                <ChevronDown size={18} />
                                                            )}
                                                        </button>
                                                    </TableCell>
                                                </TableRow>

                                                {/* Expanded Products List */}

                                            </>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </ComponentCard>
            </div>
        </>
    );
}
