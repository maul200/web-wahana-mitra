"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Map } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

interface GlobeZoomMapProps {
  companyName: string;
  embedSrc: string;
  longitude?: number;
  latitude?: number;
}

export default function GlobeZoomMap({
  companyName,
  embedSrc,
  longitude = 105.3137,
  latitude = -5.3358,
}: GlobeZoomMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Mengatur fase transisi halus dari 3D Globe -> Google Maps asli
  const [stageLabel, setStageLabel] = useState("Indonesia");
  const [showGlobeOverlay, setShowGlobeOverlay] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);

  const clearScheduledTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const runFlightToGmaps = useCallback(
    (map: Map) => {
      clearScheduledTimers();
      setIsAnimating(true);
      setShowGlobeOverlay(true);
      setStageLabel("Indonesia");

      // Posisi awal di luar angkasa (Bola Bumi 3D)
      map.jumpTo({
        center: [108.0, -2.0],
        zoom: 1.4,
        pitch: 0,
        bearing: 0,
      });

      // Tahap 1: Meluncur ke Pulau Sumatera
      const t1 = setTimeout(() => {
        setStageLabel("Pulau Sumatera");
        map.flyTo({
          center: [103.8, -3.2],
          zoom: 5.2,
          pitch: 12,
          bearing: 0,
          duration: 1500,
          essential: true,
        });
      }, 300);

      // Tahap 2: Masuk ke Provinsi Lampung
      const t2 = setTimeout(() => {
        setStageLabel("Provinsi Lampung");
        map.flyTo({
          center: [105.26, -5.15],
          zoom: 9.2,
          pitch: 20,
          bearing: 0,
          duration: 1400,
          essential: true,
        });
      }, 1700);

      // Tahap 3: Menukik ke titik Jati Agung, Lampung Selatan
      const t3 = setTimeout(() => {
        setStageLabel("Lamsel,  Jati Agung, Karang Anyar");
        map.flyTo({
          center: [longitude, latitude],
          zoom: 15.6,
          pitch: 0,
          bearing: 0,
          duration: 1600,
          essential: true,
        });
      }, 3000);

      // Tahap 4: Cross-fade halus meleburkan 3D Globe ke Google Maps asli di bawahnya
      const t4 = setTimeout(() => {
        setShowGlobeOverlay(false);
        setIsAnimating(false);
      }, 4350);

      timersRef.current.push(t1, t2, t3, t4);
    },
    [longitude, latitude]
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        projection: { type: "globe" },
        sources: {
          "osm-tiles": {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "&copy; OpenStreetMap contributors",
          },
        },
        layers: [
          {
            id: "osm-tiles-layer",
            type: "raster",
            source: "osm-tiles",
            minzoom: 0,
            maxzoom: 19,
          },
        ],
        sky: {
          "atmosphere-blend": [
            "interpolate",
            ["linear"],
            ["zoom"],
            0,
            1,
            5,
            1,
            7,
            0,
          ],
        },
      },
      center: [108.0, -2.0],
      zoom: 1.4,
      pitch: 0,
      interactive: false,
      attributionControl: false,
    });

    mapRef.current = map;

    map.on("load", () => {
      runFlightToGmaps(map);
    });

    return () => {
      clearScheduledTimers();
      map.remove();
      mapRef.current = null;
    };
  }, [runFlightToGmaps]);

  return (
    <div
      data-lenis-prevent
      className="relative h-full w-full overflow-hidden bg-[var(--color-bg-subtle)]"
    >
      {/* ================================================================== */}
      {/* LAPISAN 1 (BAWAH - UTAMA): Google Maps Asli (Interaktif Penuh)     */}
      {/* ================================================================== */}
      <iframe
        src={embedSrc}
        title={`Peta Lokasi ${companyName}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`pointer-events-auto -mt-[150px] h-[calc(100%+150px)] w-full border-0 transition-transform duration-1000 ease-out ${
          showGlobeOverlay ? "scale-105" : "scale-100"
        }`}
      />

      {/* ================================================================== */}
      {/* LAPISAN 2 (ATAS - OVERLAY TRANSISI): 3D Globe Zoom-In Sequence     */}
      {/* Otomatis menghilang halus (opacity-0 + pointer-events-none)        */}
      {/* ================================================================== */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-20 bg-[#050811] transition-all duration-1000 ease-out ${
          showGlobeOverlay
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-110 opacity-0"
        }`}
      >
        <div ref={mapContainerRef} className="h-full w-full" />

        {/* Indikator Wilayah Melayang di Pojok Kiri Atas Saat Terbang */}
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-accent)]" />
          <span>{stageLabel}</span>
        </div>
      </div>

      {/* ================================================================== */}
      {/* Tombol Putar Ulang Animasi Zoom di Pojok Kanan Atas Peta           */}
      {/* ================================================================== */}
      <button
        type="button"
        onClick={() => mapRef.current && runFlightToGmaps(mapRef.current)}
        disabled={isAnimating}
        className="absolute top-4 right-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)]/95 px-3.5 py-1.5 text-xs font-bold text-[var(--color-primary)] shadow-md backdrop-blur-xs transition-all hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverse)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 4v5h5M20 20v-5h-5M4 9a8 8 0 0 1 13.66-5.66L20 5M20 15a8 8 0 0 1-13.66 5.66L4 19"
          />
        </svg>
        <span>{isAnimating ? "Menuju Lokasi..." : "Putar Ulang Zoom"}</span>
      </button>
    </div>
  );
}