/**
 * 新建报表弹窗。
 * Report creation modal.
 *
 * 它负责收集用户选择的时间范围，并转换成后端需要的 ISO 时间戳。
 * It collects a date range from the user and normalizes it into backend-ready ISO timestamps.
 */
"use client";

import { DatePicker, Form, Modal } from "antd";
import dayjs, { Dayjs } from "dayjs";

interface ReportCreateModalProps {
  // 控制弹窗开关。
  open: boolean;
  // 控制确认按钮的提交加载状态。
  submitting: boolean;
  // 点击取消时触发。
  onCancel: () => void;
  // 表单校验通过后的提交函数。
  onSubmit: (values: { startDate: string; endDate: string }) => Promise<void>;
}

interface ReportRangeForm {
  // 日期区间选择结果。
  range: [Dayjs, Dayjs];
}

// 新建报表弹窗组件，负责日期区间输入和提交。
export function ReportCreateModal({
  open,
  submitting,
  onCancel,
  onSubmit,
}: ReportCreateModalProps) {
  const [form] = Form.useForm<ReportRangeForm>();

  // 点击确认后校验表单并把日期范围转换成标准时间戳。
  const handleOk = async () => {
    // 表单里选的是日期，所以这里要扩展成当天开始和结束的 ISO 边界时间。
    // The form stores day values, so the modal expands them to full-day ISO boundaries.
    const values = await form.validateFields();

    await onSubmit({
      startDate: values.range[0].startOf("day").toISOString(),
      endDate: values.range[1].endOf("day").toISOString(),
    });

    // 提交成功后重置表单，避免下次打开时残留旧值。
    form.resetFields();
  };

  // 关闭弹窗时同步清理表单状态。
  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title="新建分析报表"
      open={open}
      okText="创建报表"
      cancelText="取消"
      onOk={() => void handleOk()}
      onCancel={handleCancel}
      confirmLoading={submitting}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ range: [dayjs().subtract(1, "day"), dayjs().subtract(1, "day")] }}
      >
        <Form.Item
          label="分析时间范围"
          name="range"
          rules={[{ required: true, message: "请选择开始时间和结束时间" }]}
        >
          <DatePicker.RangePicker className="w-full" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
