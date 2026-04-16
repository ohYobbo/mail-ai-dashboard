"use client";

import dayjs from "dayjs";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog } from "@/components/ui/dialog";

interface ReportCreateModalProps {
  open: boolean;
  submitting: boolean;
  onCancel: () => void;
  onSubmit: (values: { startDate: string; endDate: string }) => Promise<void>;
}

export function ReportCreateModal({
  open,
  submitting,
  onCancel,
  onSubmit,
}: ReportCreateModalProps) {
  const defaultDate = dayjs().subtract(1, "day").format("YYYY-MM-DD");
  const [startDate, setStartDate] = useState(defaultDate);
  const [endDate, setEndDate] = useState(defaultDate);
  const [error, setError] = useState<string>();

  const reset = () => {
    setStartDate(defaultDate);
    setEndDate(defaultDate);
    setError(undefined);
  };

  const handleSubmit = async () => {
    if (!startDate || !endDate) {
      setError("请选择开始和结束日期。");
      return;
    }

    if (startDate > endDate) {
      setError("开始日期不能晚于结束日期。");
      return;
    }

    setError(undefined);
    await onSubmit({
      startDate: dayjs(startDate).startOf("day").toISOString(),
      endDate: dayjs(endDate).endOf("day").toISOString(),
    });
    reset();
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        reset();
        onCancel();
      }}
      title="新建报告"
      description="选择一个日期范围，系统会按自然日生成对应时间段的邮件报告。"
      footer={
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="ghost"
            onClick={() => {
              reset();
              onCancel();
            }}
          >
            取消
          </Button>
          <Button onClick={() => void handleSubmit()} disabled={submitting}>
            {submitting ? "生成中…" : "生成报告"}
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <Field label="开始日期">
          <DatePicker value={startDate} onChange={setStartDate} />
        </Field>
        <Field label="结束日期">
          <DatePicker value={endDate} onChange={setEndDate} />
        </Field>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </div>
    </Dialog>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}
