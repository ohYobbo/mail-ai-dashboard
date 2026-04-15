/*
 * @Author: chen
 * @Date: 2026-04-08 16:44:17
 * @Description: 
 */
/**
 * 共享页面头组件。
 * Shared page header component.
 *
 * 它统一了各页面的标题、副标题和右侧操作区样式。
 * It standardizes the title, subtitle, and optional action area across pages.
 */
import { Typography } from "antd";

interface PageHeaderProps {
  // 页面主标题。
  title: string;
  // 页面说明文字。
  description?: string;
  // 标题区右侧操作区域。
  extra?: React.ReactNode;
}

// 页面头部组件，统一标题区和右侧操作区布局。
export function PageHeader({ title, description, extra }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div>
        <Typography.Title level={2} className="mb-1!">
          {title}
        </Typography.Title>
        {description ? (
          <Typography.Paragraph type="secondary" className="mb-0!">
            {description}
          </Typography.Paragraph>
        ) : null}
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
}
