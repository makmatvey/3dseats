"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import type { InstancedMesh } from "three";
import { Color, Object3D } from "three";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";
import type { Seat } from "@/lib/seats/types";
import { useViewerStore } from "@/lib/store/viewerStore";

const temp = new Object3D();
const available = new Color(ARENA_MATERIAL.seatPad.color);
const selected = new Color("#c8102e");
const sold = new Color("#5a6578");
const dimmed = new Color("#9aa7bb");
const sectionGlow = new Color("#f0c9cf");

type SeatInstancesProps = {
  seats: Seat[];
  castShadow?: boolean;
};

export function SeatInstances({
  seats,
  castShadow = false,
}: SeatInstancesProps) {
  const meshRef = useRef<InstancedMesh>(null);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);
  const filterSection = useViewerStore((state) => state.filterSection);
  const filterRow = useViewerStore((state) => state.filterRow);
  const selectSeat = useViewerStore((state) => state.selectSeat);

  const colors = useMemo(() => {
    return seats.map((seat) => {
      if (seat.id === selectedSeatId) {
        return selected;
      }
      if (seat.status !== "available") {
        return sold;
      }
      if (filterSection && seat.section !== filterSection) {
        return dimmed;
      }
      if (filterRow && seat.row !== filterRow) {
        return sectionGlow;
      }
      if (filterSection && seat.section === filterSection) {
        return available;
      }
      return available;
    });
  }, [seats, selectedSeatId, filterSection, filterRow]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    seats.forEach((seat, index) => {
      const [x, y, z] = seat.position;
      temp.position.set(x, y, z);
      temp.rotation.set(0, -seat.facingAngle + Math.PI / 2, 0);
      temp.scale.set(0.38, 0.3, 0.42);
      temp.updateMatrix();
      mesh.setMatrixAt(index, temp.matrix);
      mesh.setColorAt(index, colors[index]);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [seats, colors]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, seats.length]}
      castShadow={castShadow}
      frustumCulled
      onClick={(event) => {
        event.stopPropagation();
        const index = event.instanceId;
        if (index == null) {
          return;
        }
        const seat = seats[index];
        if (!seat || seat.status !== "available") {
          return;
        }
        const same = seat.id === selectedSeatId;
        selectSeat(same ? null : seat.id, { fly: !same });
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={ARENA_MATERIAL.seatPad.color}
        roughness={ARENA_MATERIAL.seatPad.roughness}
        metalness={ARENA_MATERIAL.seatPad.metalness}
      />
    </instancedMesh>
  );
}
