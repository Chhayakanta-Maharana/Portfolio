"use client";

import React, { useCallback, useEffect, useState } from "react";
import BuildingInteriorModal from "@/components/BuildingInteriorModal";
import KonohaTownCanvas from "@/components/KonohaTownCanvas";
import TownHUD from "@/components/TownHUD";
import { fetchTownData } from "@/lib/api";
import {
  Building,
  PatrolRoute,
  TimeOfDay,
  TownBootstrap,
  TownNPC,
} from "@/types/portfolio";

export default function KonohaTownPage() {
  const [townData, setTownData] = useState<TownBootstrap | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeBuilding, setActiveBuilding] = useState<Building | null>(null);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("day");
  const [followPerson, setFollowPerson] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const [npcTriggerRequest, setNpcTriggerRequest] = useState<{
    slug: string;
    nonce: number;
  } | null>(null);

  const [walkToBuildingRequest, setWalkToBuildingRequest] = useState<{
    slug: string;
    nonce: number;
  } | null>(null);

  const [activePersonInfo, setActivePersonInfo] = useState<{
    npc: TownNPC;
    route: PatrolRoute;
    status: "walking" | "arrived";
  } | null>(null);

  const loadTown = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchTownData();
      setTownData(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the Django backend."
      );
    }
  }, []);

  useEffect(() => {
    loadTown();
  }, [loadTown]);

  const handleEnterBuildingDirect = (slug: string) => {
    const found = townData?.buildings.find((b) => b.slug === slug);
    if (found) {
      setActiveBuilding(found);
    }
  };

  const handleWalkToBuilding = (slug: string) => {
    setActiveBuilding(null);
    setWalkToBuildingRequest({ slug, nonce: Date.now() });
  };

  const handleTriggerNPC = (slug: string) => {
    setActiveBuilding(null);
    setNpcTriggerRequest({ slug, nonce: Date.now() });
  };

  if (error) {
    return (
      <main className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 p-6 text-center">
        <div className="max-w-md rounded-3xl border border-red-500/30 bg-slate-900/90 p-7 shadow-2xl">
          <div className="font-jp text-xl font-bold text-orange-400">
            木ノ葉サーバー接続待機中
          </div>
          <h2 className="mt-2 text-lg font-bold text-white">
            Django Backend Not Reachable
          </h2>
          <p className="mt-2 text-sm text-slate-300">{error}</p>
          <p className="mt-3 rounded-xl bg-slate-950 p-3 font-mono-code text-xs text-slate-400">
            cd e:\Portfolio\backend &amp;&amp; python manage.py runserver 8000
          </p>
          <button
            onClick={loadTown}
            className="mt-5 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-orange-400"
          >
            Retry Connection
          </button>
        </div>
      </main>
    );
  }

  if (!townData) {
    return (
      <main className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-white">
        <div className="font-jp text-2xl font-bold tracking-widest text-orange-400">
          木ノ葉隠れの里
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Summoning Konoha Portfolio from Django API...
        </p>
      </main>
    );
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-slate-950">
      <KonohaTownCanvas
        buildings={townData.buildings}
        npcs={townData.npcs}
        activeBuilding={activeBuilding}
        timeOfDay={timeOfDay}
        followPerson={followPerson}
        resetSignal={resetSignal}
        npcTriggerRequest={npcTriggerRequest}
        walkToBuildingRequest={walkToBuildingRequest}
        onSelectBuilding={(b) => setActiveBuilding(b)}
        onPersonUpdate={(info) => setActivePersonInfo(info)}
      />

      <TownHUD
        profile={townData.profile}
        buildings={townData.buildings}
        npcs={townData.npcs}
        stats={townData.stats}
        timeOfDay={timeOfDay}
        followPerson={followPerson}
        activePersonInfo={activePersonInfo}
        onChangeTimeOfDay={setTimeOfDay}
        onToggleFollowPerson={() => setFollowPerson((f) => !f)}
        onResetOverview={() => {
          setActiveBuilding(null);
          setActivePersonInfo(null);
          setResetSignal((n) => n + 1);
        }}
        onWalkToBuilding={handleWalkToBuilding}
        onEnterBuildingDirect={handleEnterBuildingDirect}
        onTriggerNPC={handleTriggerNPC}
      />

      {activeBuilding && (
        <BuildingInteriorModal
          building={activeBuilding}
          allBuildings={townData.buildings}
          profile={townData.profile}
          skills={townData.skills}
          onClose={() => setActiveBuilding(null)}
          onNavigateBuilding={handleEnterBuildingDirect}
        />
      )}
    </main>
  );
}
