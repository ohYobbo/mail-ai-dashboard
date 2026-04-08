import { Typography } from "antd";

interface PageHeaderProps {
  title: string;
  description?: string;
  extra?: React.ReactNode;
}

export function PageHeader({ title, description, extra }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div>
        <Typography.Title level={2} className="!mb-1">
          {title}
        </Typography.Title>
        {description ? (
          <Typography.Paragraph type="secondary" className="!mb-0">
            {description}
          </Typography.Paragraph>
        ) : null}
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
}
