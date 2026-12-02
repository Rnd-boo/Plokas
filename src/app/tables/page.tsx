"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ChevronDown, MapPin, Search, Star, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { NAVBAR_CONSTANT } from "@/components/common/navbar";
import SignInButton from "@/components/common/sign-in-button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Semua", "Cafe", "Restoran", "Fine Dining", "Fast Food"];

const MOCK_RESTAURANTS = [
  {
    id: "1",
    name: "The Garden Bistro",
    distance: "2.3 km",
    address: "Jl. Melati No.12",
    reviews: "1.2k",
    cuisine: "Italian & Western",
    availableTables: 5,
    image: "🍽️",
  },
  {
    id: "2",
    name: "Urban Coffee House",
    distance: "3.1 km",
    address: "Jl. Sudirman No.45",
    reviews: "856",
    cuisine: "Coffee & Dessert",
    availableTables: 3,
    image: "☕",
  },
  {
    id: "3",
    name: "Skyline Resto",
    distance: "4.5 km",
    address: "Jl. Thamrin No.88",
    reviews: "2.1k",
    cuisine: "Fine Dining",
    availableTables: 2,
    image: "🌆",
  },
];

export default function TablesPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <button className="flex items-center gap-2 text-foreground">
            <MapPin className="size-5" />
            <span className="font-medium">Medan</span>
            <ChevronDown className="size-4" />
          </button>

          <Button size="icon" onClick={() => setIsMenuOpen(true)}>
            <Menu className="size-5" />
          </Button>

          <Drawer open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle className="flex justify-between text-2xl">
                  Plokas.
                  <Button
                    size="icon"
                    onClick={() => setIsMenuOpen(false)}
                    className="-mt-1"
                  >
                    <X className="size-5" />
                  </Button>
                </DrawerTitle>
              </DrawerHeader>
              <div className="flex flex-col gap-4 mt-4 p-4 pb-0">
                {NAVBAR_CONSTANT.map((nav) => (
                  <Link href={nav.value} key={nav.value}>
                    {nav.title}
                  </Link>
                ))}
                <Separator />
              </div>
              <DrawerFooter className="w-full">
                <SignInButton />
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input
            placeholder="Cari restoran, masakan, atau lokasi..."
            className="pl-10 bg-muted/50 border-0"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Category Chips */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className={cn("whitespace-nowrap rounded-full", selectedCategory === category ? "" : "hover:bg-primary/10")}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Restaurant List */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Restoran Terdekat</h2>
          <button className="text-sm text-primary">Lihat Semua →</button>
        </div>

        <div className="">
          {MOCK_RESTAURANTS.map((restaurant) => (
            <Link href={`/tables/${restaurant.id}`} key={restaurant.id}>
              <Card className="p-0 mb-4 hover:shadow-md transition-shadow duration-200">
                {/* Image Placeholder */}
                <CardContent className="px-0">
                <div className="aspect-video bg-muted flex items-center justify-center ">
                  {restaurant.image}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-base mb-1">
                        {restaurant.name}
                      </h3>
                       <span className="text-muted-foreground">
                      {restaurant.cuisine}
                    </span>
                      <p className="text-sm text-muted-foreground">
                        <MapPin className="inline size-3 mr-1" />
                        {restaurant.distance} • {restaurant.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 text-sm">
                      <span className="size-2 rounded-full bg-green-500" />
                      <span className="text-green-600 font-medium">
                        {restaurant.availableTables} meja tersedia
                      </span>
                    </span>
                  </div>
                </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
