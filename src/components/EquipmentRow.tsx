// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Equipment } from "../types";
import "./EquipmentRow.css";
import { borrowRequest, returnRequest, removeRequest } from "../api";

const USER_ID = "ก้อง";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const queryClient = useQueryClient();
  const borrow = useMutation({
    mutationFn: (id: number) =>
      borrowRequest(id, USER_ID),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["items"],
      }),
  });

  const giveBack = useMutation({
    mutationFn: (id: number) =>
      returnRequest(id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["items"]
      }),
  });

  const remove = useMutation({
    mutationFn: (id: number) =>
      removeRequest(id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["items"]
      }),
  });

  return (
    <li>
      <span>
        {item.name} ·{" "}
        {item.status === "available" ? "ว่าง" : `${item.borrowedBy}ยืม`}
      </span>

      {item.status === "available" ? (
        <button
          disabled={borrow.isPending}
          onClick={() => borrow.mutate(item.id)}
        >
          ยืม
        </button>
      ) : (
        <button
          disabled={giveBack.isPending}
          onClick={() => giveBack.mutate(item.id)}
        >
          คืน
        </button>
      )}
      <button
        disabled={remove.isPending}
        onClick={() => remove.mutate(item.id)}
      >
        ลบ
      </button>

      {borrow.isError && <span role="alert">{borrow.error.message}</span>}
      {giveBack.isError && <span role="alert">{giveBack.error.message}</span>}
      {remove.isError && <span role="alert">{remove.error.message}</span>}
    </li>
  );
}
