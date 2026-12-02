"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, MapPin, Star, Users } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

const MOCK_RESTAURANT = {
  id: "1",
  name: "The Garden Bistro",
  address: "Jl. Melati No.12, Jakarta",
  rating: 4.7,
  reviews: "1.2k",
  cuisine: "Italian & Western",
  image: "🍽️",
};

const MOCK_TABLES = [
  {
    id: "t1",
    name: "Table 1",
    location: "Window",
    capacity: 4,
    status: "available",
  },
  {
    id: "t2",
    name: "Table 2",
    location: "Corner",
    capacity: 2,
    status: "available",
  },
  {
    id: "t3",
    name: "Table 3",
    location: "Patio",
    capacity: 6,
    status: "occupied",
  },
  {
    id: "t4",
    name: "Table 4",
    location: "Center",
    capacity: 4,
    status: "available",
  },
  {
    id: "t5",
    name: "Table 5",
    location: "Window",
    capacity: 2,
    status: "reserved",
    reservedUntil: "19:00",
  },
];

const TIME_SLOTS = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
];

export default function RestaurantTablesPage() {
  const params = useParams();
  const router = useRouter();
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showTimeDialog, setShowTimeDialog] = useState(false);

  const handleTableSelect = (tableId: string) => {
    setSelectedTable(tableId);
    setShowTimeDialog(true);
  };

  const handleConfirmReservation = () => {
    // shortcut: mock confirmation, add API call when backend ready
    alert(
      `Reservation confirmed!\nTable: ${selectedTable}\nTime: ${selectedTime}`
    );
    setShowTimeDialog(false);
    setSelectedTable(null);
    setSelectedTime(null);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            // className="-ml-2"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold">{MOCK_RESTAURANT.name}</h1>
            <p className="text-xs text-muted-foreground">
              {MOCK_RESTAURANT.cuisine}
            </p>
          </div>
        </div>
      </header>

      {/* Restaurant Info */}
      <div className="px-4 border-b border-border bg-muted aspect-video flex flex-col justify-end">
        {/* <div className="flex items-center justify-center text-6xl mb-3">
          {MOCK_RESTAURANT.image}
        </div> */}
        <div className="pb-2">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <MapPin className="size-3" />
            {MOCK_RESTAURANT.address}
          </p>
        </div>
      </div>
      <div className="px-4 py-3 flex items-center justify-between border-b border-border">
          <div className="flex flex-col items-center w-1/2">
            <p className="text-sm text-muted-foreground">Recent Queue</p>
            <p>401</p>
          </div>
          <Separator orientation="vertical" className="mx-2" />
        <Button className="w-1/2 ">Queue</Button>
      </div>
      {/* Available Tables */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-semibold mb-4">Available Tables</h2>

        <div className="space-y-3">
          {MOCK_TABLES.map((table) => {
            const isAvailable = table.status === "available";

            return (
              <Card key={table.id}>
                <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{table.name}</h3>
                      <span className="text-xs text-muted-foreground">
                        • {table.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-muted-foreground">
                        <Users className="inline size-3 mr-1" />
                        {table.capacity} seats
                      </span>
                      <span
                        className={`flex items-center gap-1.5 ${
                          isAvailable
                            ? "text-green-600"
                            : table.status === "reserved"
                              ? "text-orange-600"
                              : "text-muted-foreground"
                        }`}
                      >
                        <span
                          className={`size-2 rounded-full ${
                            isAvailable
                              ? "bg-green-500"
                              : table.status === "reserved"
                                ? "bg-orange-500"
                                : "bg-gray-400"
                          }`}
                        />
                        {isAvailable
                          ? "Available"
                          : table.status === "reserved"
                            ? `Reserved until ${table.reservedUntil}`
                            : "Filled"}
                      </span>
                    </div>
                  </div>

                  <Button
                    disabled={!isAvailable}
                    onClick={() => handleTableSelect(table.id)}
                    size="sm"
                  >
                    Select
                  </Button>
                </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Time Selection Dialog */}
      <Dialog open={showTimeDialog} onOpenChange={setShowTimeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Reservation Time</DialogTitle>
          </DialogHeader>

          <div className="py-4">
            <p className="text-sm text-muted-foreground mb-4">
              Table: {MOCK_TABLES.find((t) => t.id === selectedTable)?.name}
            </p>

            <div className="grid grid-cols-3 gap-2 mb-6">
              {TIME_SLOTS.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  onClick={() => setSelectedTime(time)}
                  className="rounded-full"
                >
                  {time}
                </Button>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setShowTimeDialog(false);
                  setSelectedTime(null);
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                disabled={!selectedTime}
                onClick={handleConfirmReservation}
              >
                Confirm
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
