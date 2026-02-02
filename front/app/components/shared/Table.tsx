'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { SkeletonComponent } from "./Skeleton";

import { BtnIcon } from "@/components/shared/BtnIcon"
import { EyeIcon, PencilIcon, TrashIcon } from "lucide-react"

interface Header {
    key: string;
    label: string;
}

interface IProps<T> {
    headers: Header[];
    rows: T[];
    isLoading: boolean;
    onEdit?: (row: T) => void;
    onDelete?: (row: T) => void;
    onDetails?: (row: T) => void;
};

export const TableComponent = <T extends Record<string, any>>({ headers, rows, isLoading, onEdit, onDelete, onDetails }: IProps<T>) => {

    const getHeaders = () => {
        return Array.isArray(headers) ? headers : [];
    }

    const getRows = () => {
        return Array.isArray(rows) ? rows : [];
    }

    return (
        <div>
            <Table>
                {getHeaders().length > 0 && (
                    <TableHeader>
                        <TableRow>
                            {getHeaders().map((header, index) => (
                                <TableHead key={index}>{header.label}</TableHead>
                            ))}
                            {(onEdit || onDelete) && <TableHead>Acciones</TableHead>}
                        </TableRow>
                    </TableHeader>
                )}

                <TableBody>
                    {isLoading && (
                        <TableRow>
                            <TableCell colSpan={getHeaders().length + (onEdit || onDelete ? 1 : 0)}>
                                <SkeletonComponent />
                            </TableCell>
                        </TableRow>
                    )}
                    {!isLoading && getRows().map((row, rowIndex) => (
                        <TableRow key={rowIndex}>
                            {getHeaders().map((header, colIndex) => (
                                <TableCell key={colIndex}>
                                    {row[header.key]}
                                </TableCell>
                            ))}
                            {(onEdit || onDelete) && (
                                <TableCell className="flex gap-2">
                                    {onEdit && (
                                        <BtnIcon
                                            action={() => onEdit(row)}
                                            child={<PencilIcon className="text-gray-700" />}
                                        />
                                    )}
                                    {onDelete && (
                                        <BtnIcon
                                            action={() => onDelete(row)}
                                            child={<TrashIcon className="text-red-500" />}
                                        />
                                    )}
                                    {onDetails && (
                                        <BtnIcon
                                            action={() => onDetails(row)}
                                            child={<EyeIcon className="text-gray-700" />}
                                        />
                                    )}
                                </TableCell>
                            )}
                        </TableRow>
                    ))}
                    {!isLoading && getRows().length === 0 && (
                        <TableRow>
                            <TableCell
                                colSpan={getHeaders().length + (onEdit || onDelete ? 1 : 0)}
                                className="text-center py-4"
                            >
                                No records found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
